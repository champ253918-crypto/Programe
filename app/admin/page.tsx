"use client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
interface Dataadmin {
    fullname: string
    email: string
    statususer: string
    usertype: string
}
export function Middleware() {
    const router = useRouter();
    const [dataadmin, setdataadmin] = useState<Dataadmin>();
    console.log(dataadmin);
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
export default function Admin() {
    // check api middle for verify usertype for admin
    Middleware();
    return (
        <div>

        </div>
    )
}