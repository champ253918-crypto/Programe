import { NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
    try {
        
        return NextResponse.json({}, { status: 200 });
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