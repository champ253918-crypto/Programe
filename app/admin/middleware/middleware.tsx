"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface Dataadmin {
    fullname: string
    email: string
    statususer: string
    usertype: string
}
export function useAdminAuth() {
    const router = useRouter();
    const [dataadmin, setDataadmin] = useState<Dataadmin | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await fetch('/api/verifytoken', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    alert("ขออภัยคุณไม่มีสิทธิ์เข้าถึงหน้านี้");
                    router.replace("/");
                } else {
                    const data = await response.json();
                    setDataadmin(data?.data);
                }
            } catch (error) {
                console.log(error);
                router.replace("/");
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, [router]);

    return { dataadmin, isLoading };
}