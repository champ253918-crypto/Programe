import { prisma } from "@/lib/database";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
interface users {
    fullname: string
    email: string
    nameimage: string,
    dateofbirth: string,
    phone:string,
    statususer:string,
    usertype:string,
    created_at: string,
    deleted_at: string,
    updated_at: string
    address:string
}
export async function GET(request: NextRequest) {
    try {
            const cookie = await request.cookies.get("auth");
            if (cookie === null) {
    
                return NextResponse.json({
                    message: "ไม่พบโทเค่น กรุณาล็อกอิน"
                }, { status: 404 })
            }
            const user: users = jwtDecode(cookie?.value as string)
            const userdata = await prisma.users.findUnique({
                select: {
                    fullname: true,
                    email: true,
                    nameimage: true,
                    phone:true,
                    statususer:true,
                    usertype:true,
                    dateofbirth: true,
                    created_at: true,
                    deleted_at: true,
                    updated_at: true
                },
                where: {
                    email: user.email as string
                }
            })
            return NextResponse.json({ data: userdata }, { status: 200 });
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json({ message: err.message }, { status: 500 });
        }
        return NextResponse.json({ status: 200 });
    }
}