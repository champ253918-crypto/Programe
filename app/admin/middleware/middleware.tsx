"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface Dataadmin {
    fullname: string
    email: string
    statususer: string
    usertype: string
}
export function Middleware() {
    // router for redirect if user login status isnot admin
    const router = useRouter();
    // set data for admin
    const [dataadmin, setdataadmin] = useState<Dataadmin>();
    useEffect(() => {
        const middleware = async () => {
            try {
                const response = await fetch('/api/verifytoken', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                if (response.ok) {
                    const data = await response.json();
                    // set data for admin
                    setdataadmin(data?.data);
                } else {
                    alert("ขออภัยคุณไม่มีสิทธิ์เข้าถึงหน้านี้");
                    router.replace("/");
                }
            } catch (error) {
                console.log(error);
            }
        }
        middleware();
    }, [])
}