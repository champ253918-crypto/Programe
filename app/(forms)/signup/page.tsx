"use client"
import { Suspense, useState } from 'react';
import { validateformregister } from "../validate/registervalidate"
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from 'next/navigation'
import axios from 'axios';
export default function Signup() {
    const router = useRouter()
    return (
        <div className="flex justify-center p-17 bg-[url(/img/background-register.jpg)] bg-no-repeat bg-cover bg-center">
            <Formik
                initialValues={{
                    fullname:"",
                    phone:"",
                    email: "",
                    password: "",
                    confirmpassword:""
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
                            router.push("/");
                        })

                }}
            >
                {({ errors, touched }) => (
                    <Form className="bg-white text-gray-500 w-full max-w-[400px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
                        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">สมัครสมาชิก</h2>

                        <label>ชื่อ-นามสกุล</label>
                        <Field id="fullname" name="fullname" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="text" placeholder="กรุณาระบุชื่อ-นามสกุล" />
                        <ErrorMessage name="fullname" component="div" className="text-red-500" />

                        <label>หมายเลขโทรศัพท์</label>
                        <Field id="phone" name="phone" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="text" placeholder="กรุณาระบุอีเมลล์แอดเดรส" />
                        <ErrorMessage name="phone" component="div" className="text-red-500" />

                        <label>ที่อยู่อีเมลล์</label>
                        <Field id="email" name="email" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="text" placeholder="กรุณาระบุอีเมลล์แอดเดรส" />
                        <ErrorMessage name="email" component="div" className="text-red-500" />

                        <label>รหัสผ่าน</label>
                        <Field id="password" name="password" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="password" placeholder="กรุณาระบุรหัสผ่าน" />
                        <ErrorMessage name="password" component="div" className="text-red-500" />

                        <label>ยืนยันรหัสผ่าน</label>
                        <Field id="confirmpassword" name="confirmpassword" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="password" placeholder="กรุณาระบุรหัสผ่าน" />
                        <ErrorMessage name="confirmpassword" component="div" className="text-red-500" />

                        <button
                            type="submit"
                            className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium">
                            สมัครสมาชิก
                        </button>
                        <p className="text-center mt-4">มีบัญชีแล้ว? <a href="/signin" className="text-blue-500 underline">เข้าสู่ระบบ</a></p>
                    </Form>
                )}
            </Formik>
        </div>
    )
}