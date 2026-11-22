import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { prisma } from "@/lib/database";
import { getSignedUrlForUpload } from "@/service/generatesignurl";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3Client from "@/config/credention";
interface users {
    fullname: string | unknown
    email: string | unknown
}

function getImageContentType(file: File): string {
    if (file.type && file.type.startsWith("image/")) {
        return file.type;
    }

    const ext = file.name.split(".").pop()?.toLowerCase();
    switch (ext) {
        case "jpg":
        case "jpeg":
            return "image/jpeg";
        case "png":
            return "image/png";
        case "webp":
            return "image/webp";
        case "gif":
            return "image/gif";
        case "svg":
            return "image/svg+xml";
        default:
            return "application/octet-stream";
    }
}

export async function POST(request: NextRequest) {
    try {
        // verify token
        const cookie = await request.cookies.get("auth");
        if (cookie === null) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 404 })
        }
        const user: users = jwtDecode(cookie?.value as string)
        const formData = await request.formData();
        const summary = formData.get("summary")?.toString().trim() ?? "";
        const status = formData.get("status")?.toString().trim() ?? "";
        const content = formData.get("content")?.toString() ?? "";
        // จะเหลือตัวนี้ที่ต้องอัพขึ้น cloudflare
        const thumbnail = formData.get("filethumnail");
        if (!summary || !status || !content || !thumbnail) {
            return NextResponse.json(
                { message: "กรุณาตรวจสอบข้อมูล" },
                { status: 400 }
            );
        }
        if (!(thumbnail instanceof File) || thumbnail.size === 0) {
            return NextResponse.json(
                { message: "ไม่พบไฟล์รูปภาพ" },
                { status: 400 }
            );
        }

        // ตรงนี้ TypeScript รู้แล้วว่า thumbnail เป็น File แน่นอน
        const safeFileName = thumbnail.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const key = `${Date.now()}-${safeFileName}`;
        const buffer = Buffer.from(await thumbnail.arrayBuffer());
        await s3Client.send(
            new PutObjectCommand({
                Bucket: process.env.BUCKET_R2,
                Key: key,
                Body: buffer,
                ContentType: "image/png"
            })
        );
        // ถ้าเปิด Public Access / Custom Domain บน Bucket จะได้ URL รูปไปเก็บใน DB (เช่น thumnailimg_url)
        const imageUrl = `${process.env.ENDPOINT_R2_DEV}/${key}`;

        const createprivaryclouse = await prisma.corecontent.create({
            data: {
                title: summary,
                detail: content,
                status: "public",
                thumnailimg_url: key,
                users:{
                    connect:{
                        email:user.email as string
                    }
                },
            },
            
        })
        if (createprivaryclouse) {
            return NextResponse.json({ message: "success" }, { status: 200 });
        }
        return NextResponse.json({
            message: "อัปโหลดรูปภาพสำเร็จ",
            imageUrl,
        });

    } catch (err: unknown) {
        if (err instanceof Error) {
            console.log(err.message);
            return NextResponse.json(err.message, { status: 500 });
        }
        return NextResponse.json({ message: "" }, { status: 200 });

    }
}