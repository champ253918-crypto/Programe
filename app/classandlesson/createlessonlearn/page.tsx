"use client"
import ReactEditor from "@/components/quilljs/quilljs";
import React, { useState } from "react";

interface formstate {
    summary: string
    status: string
}

export default function createlessonlearn() {
    // state editor
    const [reacteditor, setreacteditor] = useState<string | null>("");
    // state file
    const [filetthumnail, setthumnail] = useState<File[] | string>([]);
    // state file
    const [vdofile, setfilevdourl] = useState<File[] | string>([]);
    // state form
    const [formstate, setformstate] = useState<formstate>({
        summary: "",
        status: "",
    });
    // set value onchange for editor
    const handlechange = (event: string) => {
        setreacteditor(event)
    }
    // set value onchange for formstate
    const handlechangeform = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setformstate((prev) => ({ ...prev, [name]: value }));
    }

    const handlechangefile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files;
        if (file && file.length) {
            const selectedFile = file[0];
            console.log("ชื่อไฟล์:", selectedFile.name);
            console.log("ขนาดไฟล์ (bytes):", selectedFile.size);
            console.log("ประเภทไฟล์:", selectedFile.type);

            // ตัวอย่าง: เตรียมส่งเข้า FormData
            const formData = new FormData();
            formData.append("file", selectedFile);

            setthumnail(selectedFile.name)
            setfilevdourl(selectedFile.name);
            // รีเซ็ตค่า input เพื่อให้เลือกไฟล์เดิมซ้ำได้ในครั้งถัดไป
            event.target.value = "";
        }
    }
    // button submit ส่งฟอร์ม
    const handlesave = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        
    }
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        สร้างข้อมูลเนื้อหาหลักในระบบ
                    </h1>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        แสดงรายละเอียดสำหรับการบทเรียนหลักในระบบ
                    </p>
                    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
                        {/* Header */}
                        <form>
                            <div className="border-b border-slate-200 pb-4 mb-6">
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                    สร้างเนื้อหาหลักในระบบ (Create Information form Learning)
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    สร้างข้อมูลต่างๆตามรายละเอียดของฟิลที่ระบุ
                                </p>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="summary" className="text-sm font-semibold text-slate-700">
                                        summary<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="summary"
                                        name="summary"
                                        placeholder="กรุณาเพิ่มรายละเอียดหัวข้อของเนื้อหา"
                                        value={formstate.summary || ""}
                                        onChange={handlechangeform}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="detail" className="text-sm font-semibold text-slate-700">
                                        detail<span className="text-red-500">*</span>
                                    </label>
                                    <ReactEditor
                                        onChange={handlechange}
                                        value={reacteditor || ""}
                                    />
                                </div>
                                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
                                    <div>
                                        <label htmlFor="detail" className="text-sm font-semibold text-slate-700">
                                            สถานะของเนื้อหาหลัก<span className="text-red-500">*</span>
                                        </label>
                                        <select id="countries"
                                            name="status"
                                            value={formstate.status}
                                            onChange={handlechangeform}
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
                                            <option>ระบุสถานะโพส</option>
                                            <option value="public">public</option>
                                            <option value="private">private</option>
                                            <option value="draft">draft</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="filethumnail" className="text-sm font-semibold text-slate-700">
                                            เลือกไฟล์รูปภาพหน้าปกเนื้อหา<span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="file"
                                            id="filethumnail"
                                            name="filethumnail"
                                            accept='image/*'
                                            placeholder="กรุณาเพิ่มรายละเอียดหัวข้อของเนื้อหา"
                                            onChange={handlechangefile}
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1">
                                    <div>
                                        <label htmlFor="vdofile" className="text-sm font-semibold text-slate-700">
                                            เลือกไฟล์วีดีโอเนื้อหา<span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="file"
                                            id="vdofile"
                                            name="vdofile"
                                            accept="video/*"
                                            onChange={handlechangefile}
                                            placeholder="กรุณาเพิ่มรายละเอียดหัวข้อของเนื้อหา"

                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                                <button
                                    type="button"
                                    className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium rounded-lg text-sm transition-all text-center"
                                >
                                    ยกเลิก
                                </button>
                                <button
                                    type="submit"
                                    onClick={handlesave}
                                    className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium rounded-lg text-sm shadow-sm transition-all text-center"
                                >
                                    บันทึกเนื้อหาหลัก
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}