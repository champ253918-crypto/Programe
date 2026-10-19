import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database"
import jwt from "jsonwebtoken"
import bcrypt from 'bcryptjs';
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
    const cookieStore = await cookies()
    try {
        const { email, password } = await request.json();
        const user = await prisma.users.findUnique({
            where: {
                email
            }
        });
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
        }

        const users = {
            email: user.email,
            fullname: user.fullname,
            usertype: user.usertype,
            userstatus : user.userstatus
        }

        const token = jwt.sign(users, process.env.JWT_SECREATEKEY as string ?? "");
        console.log(token);
        const resp = cookieStore.set({
            name:"auth",
            value:token,
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
        })

        return NextResponse.json({
            message: "success",
            data:resp,
            status_type:{
                status:user.userstatus,
                type:user.usertype
            },
        }, { status: 200 });
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json(err.message, { status: 500 });
        }
        return null;
    }
}