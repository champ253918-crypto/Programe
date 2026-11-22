"use client"
import ReactEditor from "@/components/quilljs/quilljs";
import React, { useState } from "react";

interface FormState {
    summary: string;
    status: string;
}

type FileTarget = "thumbnail" | "video";

export default function createlessonlearn() {
    const [reacteditor, setreacteditor] = useState<string | null>("");
    // state file (เก็บตัวไฟล์จริง File หรือ URL เดิมกรณี edit)
    const [thumbnailFile, setThumbnailFile] = useState<File | string | null>(null);
    const [videoFile, setVideoFile] = useState<File | string | null>(null);
    // state form
    const [formstate, setformstate] = useState<FormState>({
        summary: "",
        status: "",
    });

    const handlechange = (event: string) => {
        setreacteditor(event);
    };

    const handlechangeform = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;
        setformstate((prev) => ({ ...prev, [name]: value }));
    };

    // แยก target ว่าไฟล์นี้เป็นของ thumbnail หรือ video
    const handlechangefile = (
        event: React.ChangeEvent<HTMLInputElement>,
        target: FileTarget
    ) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        const selectedFile = files[0];

        if (target === "thumbnail") {
            setThumbnailFile(selectedFile);
        } else if (target === "video") {
            setVideoFile(selectedFile);
        }

        // รีเซ็ตค่า input เพื่อให้เลือกไฟล์เดิมซ้ำได้
        event.target.value = "";
    };

    // button submit ส่งฟอร์ม
    const handlesave = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();

        const formData = new FormData();
        formData.append("summary", formstate.summary);
        formData.append("status", formstate.status);
        formData.append("content", reacteditor ?? "");

        if (thumbnailFile instanceof File) {
            formData.append("thumbnail", thumbnailFile);
        }

        if (videoFile instanceof File) {
            formData.append("video", videoFile);
        }

        // ตัวอย่างการยิง API
        // await fetch("/api/posts", { method: "POST", body: formData });
    };
    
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
                                            onChange={(e) => handlechangefile(e, "thumbnail")}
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
                                            onChange={(e) => handlechangefile(e, "video")}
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