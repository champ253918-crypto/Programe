// src/app/api/get-signed-url/route.ts
import { NextResponse } from "next/server";
import { getSignedUrlForUpload } from "@/service/generatesignurl";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const key = searchParams.get("key");

        if (!key) {
            return NextResponse.json({ error: "Missing key parameter" }, { status: 400 });
        }

        // (แนะนำ) ตรงนี้ควรเช็ค Session / Authentication ของผู้ใช้ก่อนอนุญาตให้ดึง URL

        const url = await getSignedUrlForUpload(key);
        return NextResponse.json({ url });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}