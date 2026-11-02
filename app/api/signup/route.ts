import { prisma } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const {
            fullname,
            phone,
            email,
            password
        } = body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const users = await prisma.users.findUnique({
            where: {
                fullname,
                phone,
                email
            }
        })
        if (users) {
            return NextResponse.json(
                { error: 'อีเมลนี้ถูกใช้งาน, กรุณาใช้อีเมลอื่น' },
                { status: 409 } // 409 Conflict: ข้อมูลซ้ำ
            );
        }
        const userscreate = await prisma.users.create({
            data: {
                fullname,
                email,
                phone,
                password: hashedPassword
            }
        })
        if (!userscreate) {
            return NextResponse.json({ message: "false" }, { status: 400 });
        } else {
            return NextResponse.json({ message: "success" }, { status: 200 });
        }
    } catch (err) {
        console.error("signup error:", err);
        return Response.json(
            { error: err instanceof Error ? err.message : String(err) },
            { status: 500 }
        );
    }
}
