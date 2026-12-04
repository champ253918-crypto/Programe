"use client"

import { useEffect, useState } from "react"


export default function Createsecondary() {
    // set data after ueefect return data for api coures/primarycouse
    const [primarydata, setprimarydata] = useState();
    useEffect(() => {
        const primarycouse = async () => {
            try {
                const primarycouse = await fetch("/api/courses/primarycouse", {
                    method: "GET"
                })
                if (primarycouse.ok) {
                    const data = await primarycouse.json();
                    console.log(data)
                    setprimarydata(data?.data)
                }
            } catch (err) {
                console.log(err);
                if (err instanceof Error) {
                    console.log(err.message)
                } else {
                    console.log(err);
                }
            }
        }
        primarycouse();
    },[])
    return (
        <div>

        </div>
    )
}