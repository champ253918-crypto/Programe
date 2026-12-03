import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { prisma } from "@/lib/database";
import { Deletedobjectbucket } from "@/service/generatesignurl";
interface users {
    fullname: string | unknown
    email: string | unknown
}




export async function DELETE(request: NextRequest) {
    try {
        // verify token
        const cookie = await request.cookies.get("auth");
        if (cookie === null) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 404 })
        }
        const user: users = jwtDecode(cookie?.value as string)

        const userdata = await prisma.users.findFirst({
            select: {
                userid: true,
                email: true
            },
            where: {
                email: user.email as string
            }
        })
        if (!userdata) {
            return NextResponse.json({ message: "ไม่พบข้อมูลผู้ใช้งาน" }, { status: 404 });
        }

        const body = await request.json();
        if (!Array.isArray(body) || body.length === 0) {
            return Response.json({ message: "ไม่มีรายการที่ส่งมาลบ" }, { status: 400 });
        }
        const ids = body
            .map((item) => Number(item.id))
            .filter((id) => Number.isInteger(id) && id > 0);

        if (ids.length === 0) {
            return Response.json({ message: "ID ไม่ถูกต้อง" }, { status: 400 });
        }
        const selectiondeleted = await prisma.corecontent.findFirst({
            select: {
                thumnailimg_url: true
            },
            where: {
                id: {
                    in: ids,
                },
            }
        })
        // deleted object img
        const deleted_img = selectiondeleted?.thumnailimg_url as string
        // deleted object
        await Deletedobjectbucket(deleted_img);
        const deleted = await prisma.corecontent.deleteMany({
            where: {
                id: {
                    in: ids,
                },
            },
        });


        return NextResponse.json({
            message: "ลบข้อมูลสำเร็จ",
            deletedCount: deleted.count,
        }, { status: 200 });
    } catch (err: unknown) {
        console.error(err);
        const message =
            err instanceof Error
                ? err.message
                : typeof err === "string"
                    ? err
                    : "Internal Server Error";

        return NextResponse.json({ error: message }, { status: 500 });
    }
}