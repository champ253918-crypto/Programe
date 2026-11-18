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
                fullname: true,
                email: true,
                statususer: true,
                usertype: true
            },
            where: {
                email: user.email
            }
        });

        if (usertype?.usertype === "admin" && usertype?.statususer === "active") {
            return NextResponse.json({ 
                message: "ยินดีต้อนรับแอดมิน", 
                data: usertype
            }, { status: 200 });
        } else {
            return NextResponse.json({
                message: "คุณไม่มีสิทธิ์เข้าถึง"
            }, { status: 403 }); // เปลี่ยนจาก 404 เป็น 403 Forbidden
        }
        
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.log(err.message);
            return NextResponse.json({ message: err.message }, { status: 500 });
        }
        return NextResponse.json({ message: "เกิดข้อผิดพลาดบางอย่าง" }, { status: 500 });
    }
}