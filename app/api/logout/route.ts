import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const cookie = await request.cookies.get("auth")?.value;
        if (cookie === null) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 404 })
        }
        const response = NextResponse.json({
            message: "Logout สำเร็จ"
        }, { status: 200 });
        response.cookies.delete("auth");
        return response;
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json({
                message: err.message
            }, { status: 500 });
        } else {
            return NextResponse.json({ message: "" }, { status: 200 });
        }
    }
}