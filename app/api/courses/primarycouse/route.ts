import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { prisma } from "@/lib/database";
interface users {
    fullname: string | unknown
    email: string | unknown
}
export async function GET(request: NextRequest) {
    try {
        const token = request.cookies.get('auth')?.value;

        // ใช้ !token เพื่อเช็คทั้ง null, undefined และ empty string
        if (!token) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 401 }); // เปลี่ยนจาก 404 เป็น 401 Unauthorized
        }

        const user: any = jwtDecode(token);

        if (!user?.email) {
            return NextResponse.json({
                message: "โทเค่นไม่ถูกต้อง"
            }, { status: 401 });
        }

        const usertype = await prisma.users.findFirst({
            select: {
                userid:true,
                fullname: true,
                email: true,
                statususer: true,
                usertype: true
            },
            where: {
                email: user.email
            }
        });
        if(!usertype){
            return NextResponse.json({
                message:"ไม่พบข้อมูลผู้ใช้งาน"
            },{status:404})
        }
        const getprimarycouse = await prisma.corecontent.findMany({
            select:{
                id:true,
                title:true,
            },
            where:{
                users:{
                    userid:usertype.userid
                }
            }
        })
        return NextResponse.json({data:getprimarycouse}, { status: 200 })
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