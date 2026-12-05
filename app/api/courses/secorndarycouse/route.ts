import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { prisma } from "@/lib/database";
interface users {
    fullname: string | unknown
    email: string | unknown
}
export async function POST(request: NextRequest) {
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
                userid: true,
                fullname: true,
                email: true,
                statususer: true,
                usertype: true
            },
            where: {
                email: user.email
            }
        });
        if (!usertype) {
            return NextResponse.json({
                message: "ไม่พบข้อมูลผู้ใช้งาน"
            }, { status: 404 })
        }

        const formData = await request.formData();
        const summary = formData.get("summary")?.toString().trim() ?? "";
        const status = formData.get("status")?.toString().trim() ?? "";
        const content = formData.get("content")?.toString() ?? "";
        const catagory = formData.get("catagory")?.toString() ?? "";
        const secondary = formData.get("secondary")?.toString() ?? "";
        // ส่งข้อมูลได้แล้วเหลือนำไปเพิ่ม
        console.log(summary,status,content,catagory,secondary);
        return NextResponse.json({}, { status: 200 })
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