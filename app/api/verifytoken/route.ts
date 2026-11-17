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
        if (token === null) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 404 })
        }
        const user: users = jwtDecode(token as string)
        const usertype = await prisma.users.findFirst({
            select: {
                fullname: true,
                email: true,
                statususer: true,
                usertype: true
            },
            where: {
                email: user.email as string
            }
        })
        if (usertype?.usertype === "admin" && usertype?.statususer === "active") {
            return NextResponse.json({ 
                message: "ยินดีต้อนรับแอดมิน", 
                data:usertype
            }, { status: 200 });
        } else {
            return NextResponse.json(
                {
                    message: "คุณไม่มีสิทธิ์เข้าถึง"
                }, { status: 404 });
        }
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.log(err.message);
            return NextResponse.json(err.message, { status: 500 });
        }
        return NextResponse.json({ message: "" }, { status: 200 });

    }
}