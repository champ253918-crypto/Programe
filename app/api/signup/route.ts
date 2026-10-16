import { prisma } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { fullname, email, password } = body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        await prisma.users.create({
            data: {
                fullname,
                email,
                password: hashedPassword,
            }
        })
        return NextResponse.json({ message: "success" }, { status: 200 });
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json(err.message, { status: 500 })
        }
        return NextResponse.json(null, { status: 500 })
    }
}