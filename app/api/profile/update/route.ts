import { prisma } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
interface users {
    fullname: string | undefined
    email: string | undefined
    nameimage: string | undefined
}

interface bodyinputtype {
    field: string
    value: string | undefined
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
        const { field, value }: bodyinputtype = body;
        if (request.method === "POST") {
            const allowedFields = ['fullname','dateofbirth'];
            
            if (!allowedFields.includes(field)) {
                return Response.json({ error: 'Invalid field' }, { status: 400 });
            }
            const updatedUser = await prisma.users.update({
                where: { email: user.email },
                data: {
                    [field]: value,
                },
            });
            if(updatedUser){
                return NextResponse.json({ message: "update สำเร็จ" }, { status: 200 });
            }
            return NextResponse.json({ message: "พบค่าว่าง" }, { status: 200 });
        }
        // return NextResponse.json();
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json(err.message);
        } else {
            return NextResponse.json(err);
        }
    }
}