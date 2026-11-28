import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { prisma } from "@/lib/database";
interface users {
    fullname: string | unknown
    email: string | unknown
}
export async function GET(request:NextRequest) {
    try {
        // variable for request url search param
            const requestsearch = request.nextUrl.searchParams;
            // query string url send to backend api search
            const query = (requestsearch.get("search") || "").trim();
            // verify token
            const cookie = await request.cookies.get("auth");
            if (cookie === null) {
                return NextResponse.json({
                    message: "ไม่พบโทเค่น กรุณาล็อกอิน"
                }, { status: 404 })
            }
            const user: users = jwtDecode(cookie?.value as string)
    
            const userdata = await prisma.users.findFirst({
                select: {
                    userid: true,
                    email: true
                },
                where: {
                    email: user.email as string
                }
            })
            if (!userdata) {
                return NextResponse.json({ message: "ไม่พบข้อมูลผู้ใช้งาน" }, { status: 404 });
            }

            // ค้นหาแบบเงื่อนไขคือ เฉพาะข้อมูลที่ตรงกับหัวข้อนั้นๆ
            const searchforcouseparamer = await prisma.corecontent.findFirst({
                select: {
                    id:true,
                    title: true,
                    detail: true,
                    status: true,
                    catagory: true,
                    created_at: true,
                    updated_at: true,
                    thumnailimg_url:true,
                    usersId:true
                },
                where:{
                    usersId:userdata.userid,
                    title:query
                }
            })
            return NextResponse.json({ data: searchforcouseparamer }, { status: 200 });
        } catch (err: unknown) {
            console.error(err);
            const message =
                err instanceof Error
                    ? err.message
                    : typeof err === "string"
                        ? err
                        : "Internal Server Error";
    
            return NextResponse.json({ error: message }, { status: 500 });
        }
}