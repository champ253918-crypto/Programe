import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/database";
import { jwtDecode } from "jwt-decode";

interface users {
    fullname:string | unknown
    email:string | unknown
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
        const { current, newpass, confirm } = body;
        const userpassword = await prisma.users.findFirst({
            select: {
                password:true
            },
            where:{
                email:user.email as string
            }
        })
        const validPassword = await bcrypt.compare(current, userpassword?.password as string);
        if(!validPassword){
            return NextResponse.json({ message:"รหัสผ่านไม่ตรงกัน" }, { status: 403 });
        }
        const hashnewpassword = await bcrypt.hash(newpass,10);
        const changepassword = await prisma.users.update({
            data:{
                password:hashnewpassword
            },
            where:{
                email:user.email as string
            }
        })
        if(!changepassword){
            return NextResponse.json({ message: "ไม่เปลี่ยนแปลงรหัสได้" }, { status: 403 });
        }
        return NextResponse.json({ message: "อัพเดทรหัสผ่านสำเร็จ" }, { status: 200 });
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json({ message: err.message }, { status: 500 });
        }
        return NextResponse.json({ status: 200 });
    }
}