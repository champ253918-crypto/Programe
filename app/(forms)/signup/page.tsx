"use client"
import { Suspense, useState } from 'react';
import { validateformregister } from "../validate/registervalidate"
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Signupfunction } from '@/app/functions/singup';
export default function Signup() {
    const[message,setmessage] = useState<string | undefined>("");
    return (
        <div className="flex justify-center">
            <Formik
                initialValues={{
                    fullname: "",
                    email: "",
                    password: "",
                    confirmpassword: ""
                }}
                validationSchema={validateformregister}
                onSubmit={(values) => {
                    Signupfunction(values);
                    setmessage("สมัครสมาชิกสำเร็จ");
                }}
            >
                {({ errors, touched }) => (
                    <Form className="bg-white text-gray-500 w-full max-w-[400px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
                        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">สร้างบัญชีผู้ใช้งาน</h2>
                        <Field id="fullname" name="fullname" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="text" placeholder="กรุณาระบุชื่อ-นามสกุล" />
                        <ErrorMessage name="fullname" component="div" className="text-red-500" />

                        <Field id="email" name="email" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="text" placeholder="กรุณาระบุอีเมลล์แอดเดรส" />
                        <ErrorMessage name="email" component="div" className="text-red-500" />

                        <Field id="password" name="password" className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3" type="password" placeholder="กรุณาระบุรหัสผ่าน" />
                        <ErrorMessage name="password" component="div" className="text-red-500" />

                        <Field id="confirmpassword" name="confirmpassword" className="w-full border mt-1 bg-indigo-500/5 mb-7 border-gray-500/10 outline-none rounded py-2.5 px-3" type="password" placeholder="กรุณาระบุรหัสผ่านยืนยัน" />
                        <ErrorMessage name="confirmpassword" component="div" className="text-red-500" />
                        <div className='text-green-500'>
                            {message}
                        </div>
                        <button
                            type="submit"
                            className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium">สร้างบัญชี</button>
                        <p className="text-center mt-4">มีบัญชีผู้ใช้งานแล้ว? <a href="/signin" className="text-blue-500 underline">เข้าสู่ระบบ</a></p>
                    </Form>
                )}
            </Formik>
        </div>
    )
}