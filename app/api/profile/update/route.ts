import { prisma } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
interface users {
    fullname: string | undefined
    email: string | undefined
}
export async function POST(request: NextRequest) {
    try {
        const cookie = await request.cookies.get("auth");
        if (cookie === null) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 404 })
        }
        const user: users = jwtDecode(cookie?.value as string)
        const body = await request.json();
        const { fullname, email, dateofbirth, phone } = body;
        if (!fullname || !email || !dateofbirth || !phone) {
            return NextResponse.json({ message: "พบฟิลที่มีค่าว่างกรุณาตรวจสอบ" }, { status: 404 });
        }
        const finddata_dublicate = await prisma.users.findUnique({
            select: {
                fullname:true,
                email:true,
                phone:true
            },
            where: {
                email: user.email
            }
        })
        if (!finddata_dublicate) {
            return NextResponse.json({ message: "พบข้อมูลซ้ำ ชื่อ หรือ นามสกุล หรือ หมายเลขโทรศัพท์" }, { status: 404 });
        }
        const update = await prisma.users.update({
            data: {
                fullname,
                email,
                phone,
                dateofbirth
            },
            where: {
                email: user.email
            }
        })
        if (update) {
            return NextResponse.json({ message: "อัพเดตข้อมูลสำเร็จ" }, { status: 200 });
        } else {
            return NextResponse.json({ message: "อัพเดตข้อมูลไม่สำเร็จ" }, { status: 404 });
        }
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json(err.message);
        } else {
            return NextResponse.json(err);
        }
    }
}