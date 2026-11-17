import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { prisma } from "@/lib/database";
import { number } from "yup";
// ฟังชั่นตรวจสอบ token / cookie
interface users {
    fullname: string | unknown
    email: string

}

export async function GET(request: NextRequest) {
    try {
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
                email: user.email
            }
        })
        if (!userdata) {
            return NextResponse.json({ message: "ไม่พบข้อมูลผู้ใช้งาน" }, { status: 404 });
        }
        const addressdata = await prisma.address.findFirst({
            select: {
                addressLine: true,
                district: true,
                phone: true,
                postalCode: true,
                province: true,
                recipientName: true,
                subdistrict: true,
                user: {
                    select: {
                        userid: true,
                        email: true
                    }
                }
            },
            where: {
                userId: userdata.userid
            }
        })
        return NextResponse.json({ data: addressdata }, { status: 200 });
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
// update address

export async function POST(request: NextRequest) {
    try {
        // check cookie
        const cookie = await request.cookies.get("auth");
        if (cookie === null) {
            return NextResponse.json({
                message: "ไม่พบโทเค่น กรุณาล็อกอิน"
            }, { status: 404 })
        }
        const user: users = jwtDecode(cookie?.value as string)
        const body = await request.json();
        const userdata = await prisma.users.findFirst({
            select: {
                userid: true,
                email: true
            },
            where: {
                email: user.email
            }
        })
        if (!userdata) {
            return NextResponse.json({ message: "ไม่พบข้อมูลผู้ใช้งาน" }, { status: 404 });
        }
        const {addressLine,district,phone,postalCode,province,recipientName,subdistrict } = body;
        if(!addressLine || !district || !phone || !postalCode || !province || !recipientName || !subdistrict){
            return NextResponse.json({ message:"พบข้อมูลที่อยู่มีค่าว่างกรุณาตรวจสอบ" }, { status: 404 });
        }
        const findaddress = await prisma.address.findFirst({
            select:{
                addressLine:true,
                district:true,
                phone:true,
                postalCode:true,
                province:true,
                recipientName:true,
                subdistrict:true,
                user:{
                    select: {
                        userid: true,
                        email: true
                    }
                }
            },
            where:{
                userId: Number(userdata.userid)
            }
        })
        if(!findaddress){
            // ถ้าหาข้อมูลไม่พบ
            const createaddress = await prisma.address.create({
                data:{
                    addressLine,
                    district,
                    phone,
                    postalCode,
                    province,
                    recipientName,
                    subdistrict,
                    user:{
                        connect:{
                            userid:userdata.userid
                        }
                    }
                }
            })
            if(!createaddress){
                return NextResponse.json({ message: "สร้างข้อมูลไม่สำเร็จ" }, { status: 400 });
            }
            return NextResponse.json({ message: "สร้างข้อมูลสำเร็จ" }, { status: 200 });
        }else{
            const update = await prisma.address.updateMany({
                data:{
                    addressLine,
                    district,
                    phone,
                    postalCode,
                    province,
                    recipientName,
                    subdistrict,
                    user:{
                        connect:{
                            userid:userdata.userid
                        }
                    }
                },
                where:{
                    user:{
                        userid:userdata.userid
                    }
                }
            })
            if(!update){
                return NextResponse.json({ message: "สร้างข้อมูลไม่สำเร็จ" }, { status: 400 });
            }
            return NextResponse.json({ message: "สร้างข้อมูลสำเร็จ" }, { status: 200 });
        }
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