"use client"
import { Suspense, useState } from 'react';
import { validateformregister } from "../validate/registervalidate"
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from 'next/navigation'
import axios from 'axios';
export default function Signup() {
    const router = useRouter()
    const[message,setmessage] = useState("");
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
                        {/* Header */}
                        <div className="border-b border-slate-200 pb-4 mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                สมัครสมาชิก
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                สร้างข้อมูลสมาชิกในระบบ
                            </p>
                        </div>
                        <Formik
                            initialValues={{
                                fullname: "",
                                phone: "",
                                email: "",
                                password: "",
                                confirmpassword: ""
                            }}
                            validationSchema={validateformregister}
                            onSubmit={async (values) => {
                                await axios.post("/api/signup", values)
                                    .catch((err: unknown) => {
                                        if (err instanceof ErrorEvent) {
                                            console.log("Error log:", err.message);
                                        }
                                        return null
                                    })
                                    .then((data) => {
                                        setmessage(data?.data?.message);
                                    })

                            }}
                        >
                            {({ errors, touched }) => (
                                <Form className="space-y-6">
                                    {/* Section 1: ข้อมูลทั่วไป (Grid 1 คอลัมน์บนมือถือ / 3 คอลัมน์บนจอใหญ่) */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">

                                        {/* ชื่อผู้ใช้งาน (Read-only หรือ Edit ได้) */}
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="username" className="text-sm font-semibold text-slate-700">
                                                ชื่อ-นามสกุล<span className="text-red-500">*</span>
                                            </label>
                                            <Field
                                                id="fullname"
                                                name="fullname"
                                                type="text"
                                                placeholder="กรอกชื่อผู้ใช้งาน"
                                                required
                                                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                            />
                                            <ErrorMessage name="fullname" component="div" className="text-red-500" />
                                        </div>

                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="salesAmount" className="text-sm font-semibold text-slate-700">
                                                หมายเลขโทรศัพท์<span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative rounded-lg">
                                                <Field
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    placeholder="0.00"
                                                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                                />
                                                <ErrorMessage name="phone" component="div" className="text-red-500" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="salesAmount" className="text-sm font-semibold text-slate-700">
                                                Email<span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative rounded-lg">
                                                <Field
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    placeholder="0.00"
                                                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                                />
                                                <ErrorMessage name="email" component="div" className="text-red-500" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="salesAmount" className="text-sm font-semibold text-slate-700">
                                                password<span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative rounded-lg">
                                                <Field
                                                    type="password"
                                                    id="password"
                                                    name="password"
                                                    placeholder="0.00"
                                                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                                />
                                                <ErrorMessage name="password" component="div" className="text-red-500" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="salesAmount" className="text-sm font-semibold text-slate-700">
                                                confirmpassword<span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative rounded-lg">
                                                <Field
                                                    type="password"
                                                    id="confirmpassword"
                                                    name="confirmpassword"
                                                    placeholder="0.00"
                                                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                                />
                                                <ErrorMessage name="confirmpassword" component="div" className="text-red-500" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons (เรียงแนวตั้งในมือถือ / แนวนวนขวาในจอใหญ่) */}
                                    <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                                        <div className='text-green-500'>{message}</div>
                                        <button
                                            type="button"
                                            className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium rounded-lg text-sm transition-all text-center"
                                        >
                                            ยกเลิก
                                        </button>
                                        <button
                                            type="submit"
                                            className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium rounded-lg text-sm shadow-sm transition-all text-center"
                                        >
                                            สมัครสมาชิก
                                        </button>
                                        
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className="text-center mt-1">คุณมีบัญชี? <a href="/signin" className="text-blue-500 underline">เข้าสู่ระบบ</a></p>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            </main>
        </div>
    )
}