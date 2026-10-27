// src/app/api/get-signed-url/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getSignedUrlForUpload } from "@/service/generatesignurl";
import { prisma } from "@/lib/database";
import { jwtDecode } from "jwt-decode";

interface users {
    fullname:string | unknown
    email:string | unknown
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const key = searchParams.get("key");

        if (!key) {
            return NextResponse.json({ error: "Missing key parameter" }, { status: 400 });
        }

        // (แนะนำ) ตรงนี้ควรเช็ค Session / Authentication ของผู้ใช้ก่อนอนุญาตให้ดึง URL

        const url = await getSignedUrlForUpload(key);

        const cookie = await request.cookies.get("auth");
                if(cookie === null){
                    return NextResponse.json({
                        message:"ไม่พบโทเค่น กรุณาล็อกอิน"
                    },{status:404})
                }
                const user:users = jwtDecode(cookie?.value as string)
        await prisma.users.update({
            data:{
                nameimage:process.env.BUCKET_R2 + "/" + key
            },
            where:{
                email:user.email as string
            }
        })
        return NextResponse.json({ url });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}