import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database"
import jwt from "jsonwebtoken"
import bcrypt from 'bcryptjs';
export async function POST(request: NextRequest) {
    try {
        try {
            const { email, password } = await request.json();
            const user = await prisma.users.findUnique({ where: { email } });

            if (!user) {
                return NextResponse.json({ error: 'User not found' }, { status: 404 });
            }

            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
            }
            // เหลือใส่ jwt
            return NextResponse.json({ message: 'Login successful', user });
        } catch (err: unknown) {

        }
    } catch (err: unknown) {

    } finally {

    }
}