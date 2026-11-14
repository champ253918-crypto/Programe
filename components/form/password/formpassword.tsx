"use client"

import React, { useState } from "react"
import { EyeClosed, Eye } from "lucide-react"
import { Formik, ErrorMessage, Field, Form } from "formik"
import * as Yup from 'yup';
import axios from "axios"
import { useRouter } from 'next/navigation'

// 1. แก้ไขชื่อฟิลด์ใน Yup Schema ให้สอดคล้องกัน
export const validatepassword = Yup.object().shape({
    current: Yup.string()
        .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
        .required('กรุณากรอกรหัสผ่านปัจจุบัน')
        .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.'),
    newpass: Yup.string()
        .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
        .required('กรุณากรอกรหัสผ่านใหม่')
        .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.'),
    confirm: Yup.string()
        .min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
        .required('กรุณายืนยันรหัสผ่านใหม่')
        .matches(/[a-zA-Z]/, 'Password can only contain Latin letters.')
        .oneOf([Yup.ref('newpass')], 'รหัสผ่านใหม่ไม่ตรงกัน'), // อ้างอิงให้ตรงกับ newpass
});

export default function ChangePasswordPage() {
    // router
    const router = useRouter()

    // state สำหรับควบคุมการเปิด/ปิดดูรหัสผ่านของแต่ละช่อง
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    return (
        <div>
            <div className="max-w-4xl mx-auto p-4">
                <h1 className="text-3xl font-bold text-slate-800 mb-4">
                    เปลี่ยนแปลงรหัสผ่าน (Change Password)
                </h1>
                <p className="text-slate-600 leading-relaxed mb-6">
                    เปลี่ยนแปลงรหัสผ่านในระบบของคุณ
                </p>
                <Formik
                    initialValues={{
                        current: "",
                        newpass: "",
                        confirm: ""
                    }}
                    validationSchema={validatepassword}
                    onSubmit={async (values, { setSubmitting }) => {
                        await axios.post("/api/profile/account/password", values)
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
                        <Form>
                            <div className='grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>

                                {/* รหัสผ่านปัจจุบัน */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="current" className="text-sm font-semibold text-slate-700">
                                        รหัสผ่านปัจจุบัน
                                    </label>
                                    <div className="flex relative items-center">
                                        <Field
                                            type={showCurrent ? "text" : "password"}
                                            id="current"
                                            name="current"
                                            placeholder="กรุณาระบุรหัสผ่านปัจจุบัน"
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all pr-10"
                                        />
                                        <button
                                            className="absolute right-3 text-gray-700"
                                            type="button"
                                            onClick={() => setShowCurrent(!showCurrent)}
                                        >
                                            {showCurrent ? <Eye size={20} /> : <EyeClosed size={20} />}
                                        </button>
                                    </div>
                                    <ErrorMessage name="current" component="div" className="text-red-500 text-sm" />
                                </div>

                                {/* รหัสผ่านใหม่ */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="newpass" className="text-sm font-semibold text-slate-700">
                                        รหัสผ่านใหม่
                                    </label>
                                    <div className="flex relative items-center">
                                        <Field
                                            type={showNew ? "text" : "password"}
                                            id="newpass"
                                            name="newpass"
                                            placeholder="กรุณาระบุรหัสผ่านใหม่"
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all pr-10"
                                        />
                                        <button
                                            className="absolute right-3 text-gray-700"
                                            type="button"
                                            onClick={() => setShowNew(!showNew)}
                                        >
                                            {showNew ? <Eye size={20} /> : <EyeClosed size={20} />}
                                        </button>
                                    </div>
                                    <ErrorMessage name="newpass" component="div" className="text-red-500 text-sm" />
                                </div>

                                {/* ยืนยันรหัสผ่านใหม่ */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="confirm" className="text-sm font-semibold text-slate-700">
                                        ยืนยันรหัสผ่านใหม่
                                    </label>
                                    <div className="flex relative items-center">
                                        <Field
                                            type={showConfirm ? "text" : "password"}
                                            id="confirm"
                                            name="confirm"
                                            placeholder="กรุณาระบุรหัสผ่านใหม่อีกครั้ง"
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all pr-10"
                                        />
                                        <button
                                            className="absolute right-3 text-gray-700"
                                            type="button"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                        >
                                            {showConfirm ? <Eye size={20} /> : <EyeClosed size={20} />}
                                        </button>
                                    </div>
                                    <ErrorMessage name="confirm" component="div" className="text-red-500 text-sm" />
                                </div>

                            </div>

                            <div className="pt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium rounded-lg text-sm shadow-sm transition-all text-center"
                                >
                                    บันทึกการเปลี่ยนแปลง
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    )
}