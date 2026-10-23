import { prisma } from "@/lib/database";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
interface users {
    fullname:string | unknown
    email:string | unknown
    dateofbirth: ()=>void

}
export async function GET(request: NextRequest) {
    try {
        const cookie = await request.cookies.get("auth");
        
        return NextResponse.json({message:"OK"},{status:200});
    } catch (err: unknown) {
        if (err instanceof Error) {
            return NextResponse.json({ message: err.message }, { status: 500 });
        }
        return NextResponse.json({ status: 200 });
    }
}