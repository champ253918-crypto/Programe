"use client"
import { Suspense, useState } from 'react';
import { validateformlogin } from "../validate/loginvalidate"
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from 'next/navigation'
import axios from 'axios';
export default function Signin() {
    const router = useRouter()
    return (
        <div className="flex justify-center p-17 bg-[url(/img/background-register.jpg)] bg-no-repeat bg-cover bg-center">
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
                            if (( typeofuser || typeofadmin) && inactive){
                                // type of user = member
                                router.push("/");
                            }
                            if ( typeofuser && statususer){
                                // type of user = member
                                router.push("/");
                            }
                            if(statususer && typeofadmin){
                                // type of user = admin
                                router.push("/admin");
                            }
                        })

                }}
            >
                {({ errors, touched }) => (
                    <Form className="bg-white text-gray-500 w-full max-w-[400px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
                        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">เข้าสู่ระบบ</h2>

                        <Field id="email" name="email" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="text" placeholder="กรุณาระบุอีเมลล์แอดเดรส" />
                        <ErrorMessage name="email" component="div" className="text-red-500" />

                        <Field id="password" name="password" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="password" placeholder="กรุณาระบุรหัสผ่าน" />
                        <ErrorMessage name="password" component="div" className="text-red-500" />

                        <button
                            type="submit"
                            className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium">
                            เข้าสู่ระบบ
                        </button>
                        <p className="text-center mt-4">ยังไม่มีบัญชี? <a href="/signup" className="text-blue-500 underline">สร้างบัญชี</a></p>
                    </Form>
                )}
            </Formik>
        </div >
    )
}