"use client"

import Datatable from "@/components/datatable/datatable"
import Link from "next/link"
import { Suspense } from "react"
import { ArrowBigLeft } from "lucide-react"
export default function Classlesson() {

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 px-2 py-4  md:ml-50">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        ข้อมูลภาพรวมของเนื้อหาในระบบ
                    </h1>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        นี่คือรายละเอียดข้อมูลภาพรวมเนื้อหาในระบบ
                    </p>
                    <div className="flex justify-end pr-4">
                        <Link href="/">
                            กลับหน้าแรก
                        </Link>
                    </div>
                </div>
                <Suspense>
                    <Datatable />
                </Suspense>
            </main>
        </div>
    )
}