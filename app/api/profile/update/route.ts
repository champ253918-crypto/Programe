import { prisma } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
interface users {
    fullname: string | undefined
    email: string | undefined
    nameimage: string | undefined
}

interface bodyinputtype {
    fullname: string | undefined
    email: string | undefined
    nameimage: string | undefined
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
        const { fullname, email, nameimage }: bodyinputtype = body;
        if (request.method === "POST") {
            // อัพเดทชื่อไปก่อนละกัน
            if (!fullname) {
                const updatefullname = await prisma.users.update({
                    data: {
                        fullname,
                    },
                    where: {
                        email: user.email as string
                    }
                })
                if (updatefullname) return NextResponse.json({ message: "update ชื่อ-นามสกุลสำเร็จ" }, { status: 200 });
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