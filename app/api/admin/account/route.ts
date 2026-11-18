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

        const admindata = await prisma.users.findFirst({
            select: {
                fullname: true,
                email: true,
                statususer: true,
                usertype: true
            },
            where: {
                email: user.email
            }
        });
        console.log(admindata);
        return NextResponse.json({data:admindata}, { status: 200 });
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json({
                message: err.message
            }, { status: 500 });
        } else {
            return NextResponse.json({ message: "" }, { status: 200 });
        }
    }
}