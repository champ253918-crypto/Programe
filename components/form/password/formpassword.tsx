"use client"

import React, { useState } from "react"
import { bool } from "yup"

export default function () {
    const [currentpassword, setcurrentpassword] = useState(false);
    const [newpassword, setnewpassword] = useState(false);
    const [confirmpassword, setconfirmpassword] = useState(false);
    const [openpassword, setopenpassword] = useState({
        currentpassword: "",
        newpassword: "",
        confirmpassword: ""
    })

    const handlechangepassword = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setopenpassword((prev) => ({ ...prev, [name]: value }));
    }

    
    return (
        <div>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 mb-4">
                    เปลี่ยนแปลงรหัสผ่าน (Change Password)
                </h1>
                <p className="text-slate-600 leading-relaxed mb-6">
                    เปลี่ยนแปลงรหัสผ่านในระบบของคุณ
                </p>
                <form>

                    <div className='grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6'>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                                รหัสผ่านปัจจุบัน
                            </label>
                            <div className="flex">
                                <input
                                    type={currentpassword ? "text" : "password"}
                                    id="password"
                                    name="currentpassword"
                                    placeholder="กรุณาระบุรหัสผ่านปัจจุบัน"
                                    value={openpassword.currentpassword}
                                    onChange={handlechangepassword}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                />
                                <button className="ml-4 text-gray-700"
                                    type="button"
                                    onClick={()=>setcurrentpassword(!currentpassword)}
                                >
                                    {currentpassword ? "เปิด" : "ปิด"}
                                </button>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="status" className="text-sm font-semibold text-slate-700">
                                รหัสผ่านใหม่
                            </label>
                            <div className="flex">
                                <input
                                    type={newpassword ? "text" : "password"}
                                    id="password"
                                    name="newpassword"
                                    placeholder="กรุณาระบุรหัสผ่านใหม่"
                                    value={openpassword.newpassword}
                                    onChange={handlechangepassword}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                />
                                <button className="ml-4 text-gray-700"
                                    type="button"
                                    onClick={()=>setnewpassword(!newpassword)}
                                >
                                    {newpassword ? "เปิด" : "ปิด"}
                                </button>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="status" className="text-sm font-semibold text-slate-700">
                                ยืนยันรหัสผ่านใหม่
                            </label>
                            <div className="flex">
                                <input
                                    type={confirmpassword ? "text" : "password"}
                                    id="password"
                                    name="confirmpassword"
                                    placeholder="กรุณาระบุรหัสผ่านใหม่"
                                    value={openpassword.confirmpassword}
                                    onChange={handlechangepassword}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                />
                                <button className="ml-4 text-gray-700"
                                    type="button"
                                    onClick={()=>setconfirmpassword(!confirmpassword)}
                                >
                                    {confirmpassword ? "เปิด" : "ปิด"}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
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
                            บันทึกการเปลี่ยนแปลง
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}