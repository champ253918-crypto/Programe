"use client"

import Datatable from "@/components/datatable/datatable"
import { Suspense } from "react"

export default function Classlesson() {

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        ข้อมูลภาพรวมของเนื้อหาในระบบ
                    </h1>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        นี่คือรายละเอียดข้อมูลภาพรวมเนื้อหาในระบบ
                    </p>
                </div>
                <div className="grid gap-4 lg:ml-45 lg:mr-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {/* card */}
                    <div className="bg-neutral-primary-soft block max-w-sm p-6 border-2 border-indigo-500 rounded-base shadow-xs rounded-md">
                        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">รายการหลัก เช่น จำนวน 5 หมวดหมู่</h5>
                        <p className="text-body mb-6">หมวดหมู่ในระบบ</p>
                    </div>
                    <div className="bg-neutral-primary-soft block max-w-sm p-6 border-2 border-indigo-500 rounded-base shadow-xs rounded-md">
                        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">รายการย่อยเนื้อหาในระบบ เช่น จำนวนหลัก 5 </h5>
                        <p className="text-body mb-6">รายการในระบบจำนวนหลัก 5 </p>
                    </div>
                    <div className="bg-neutral-primary-soft block max-w-sm p-6 border-2 border-indigo-500 rounded-base shadow-xs rounded-md">
                        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">รายการเนื้อหาย่อยจำนวน เช่น 5</h5>
                        <p className="text-body mb-6">รายการในระบบจำนวนย่อย 5</p>
                    </div>
                </div>
                <Suspense>
                    <Datatable />
                </Suspense>
            </main>
        </div>
    )
}