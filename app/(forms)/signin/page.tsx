"use client"
import { Suspense, useState } from 'react';
import { validateformlogin } from "../validate/loginvalidate"
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from 'next/navigation'
import axios from 'axios';
export default function Signin() {
    const router = useRouter()
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 p-6 md:ml-40">
                <div className="max-w-2xl mx-auto">
                    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
                        {/* Header */}
                        <div className="border-b border-slate-200 pb-4 mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                Sign-in
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                เข้าสู่ระบบเพื่อตรวจสอบข้อมูลสมาชิกและทำรายการ
                            </p>
                        </div>

                        <Formik
                            initialValues={{
                                email: "",
                                password: "",
                            }}
                            validationSchema={validateformlogin}
                            onSubmit={async (values) => {
                                await axios.post("/api/signin", values)
                                    .catch((err: unknown) => {
                                        if (err instanceof ErrorEvent) {
                                            console.log("Error log:", err.message);
                                        }
                                        return null
                                    })
                                    .then((data) => {
                                        const statususer = data?.data?.userstype_status?.userstatus === "active";
                                        const inactive = data?.data?.userstype_status?.userstatus === "inactive";
                                        const typeofuser = data?.data?.userstype_status?.usertype === "member"
                                        const typeofadmin = data?.data?.userstype_status?.usertype === "admin"
                                        if ((typeofuser || typeofadmin) && inactive) {
                                            // type of user = member
                                            router.push("/");
                                        }
                                        if (typeofuser && statususer) {
                                            // type of user = member
                                            router.push("/");
                                        }
                                        if (statususer && typeofadmin) {
                                            // type of user = admin
                                            router.push("/admin");
                                        }
                                    })

                            }}
                        >
                            {({ errors, touched }) => (
                                <Form className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="salesAmount" className="text-sm font-semibold text-slate-700">
                                                Email<span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative rounded-lg">
                                                <Field
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    placeholder="กรุณาระบุที่อยู่อีเมลล์"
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
                                                    placeholder="กรุณาระบุรหัสผ่าน"
                                                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                                />
                                                <ErrorMessage name="password" component="div" className="text-red-500" />
                                            </div>
                                        </div>
                                        <div className='flex justify-end'>
                                            <a href="/signin" className="text-blue-500">ลืมรหัสผ่าน</a>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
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
                                            เข้าสู่ระบบ
                                        </button>
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className="text-center mt-1">ยังไม่มีบัญชี? <a href="/signup" className="text-blue-500 underline">สร้างบัญชี</a></p>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            </main>
        </div >
    )
}