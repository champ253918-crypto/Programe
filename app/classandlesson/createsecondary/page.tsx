"use client"

import ReactEditor from "@/components/quilljs/quilljs";
import React, { useState, useEffect } from "react";

export function LoadingDots({ text = "Loading" }: { text?: string }) {
    return (
        <span className="inline-flex items-baseline">
            <span>{text}</span>
            <span className="inline-flex w-6">
                <span className="animate-bounce [animation-delay:-0.3s]">.</span>
                <span className="animate-bounce [animation-delay:-0.15s]">.</span>
                <span className="animate-bounce">.</span>
            </span>
        </span>
    );
}

interface FormState {
    summary: string;
    status: string;
    catagory: string
}
interface secondarytype {
    id: string
    title: string
}

type FileTarget = "thumbnail" | "video";

export default function Createsecondary() {
    // set data after ueefect return data for api coures/primarycouse
    const [reacteditor, setreacteditor] = useState<string | null>("");
    // state file (เก็บตัวไฟล์จริง File หรือ URL เดิมกรณี edit)
    const [thumbnailFile, setThumbnailFile] = useState<File | string | null>(null);
    const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
    const [message, setmessage] = useState<string | null>(null);
    const [secondary, setsecondary] = useState<secondarytype[]>([]);
    // state form
    const [formstate, setformstate] = useState<FormState>({
        summary: "",
        status: "",
        catagory: "",
    });
    // get primarycouse
    useEffect(() => {
        const primarycouse = async () => {
            try {
                const primarycouse = await fetch("/api/courses/primarycouse", {
                    method: "GET"
                })
                if (primarycouse.ok) {
                    const data = await primarycouse.json();
                    setsecondary(data?.data)
                }
            } catch (err) {
                console.log(err);
                if (err instanceof Error) {
                    console.log(err.message)
                } else {
                    console.log(err);
                }
            }
        }
        primarycouse();
    }, [])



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
            setThumbnailPreview((prev) => {
                if (prev) URL.revokeObjectURL(prev);
                return URL.createObjectURL(selectedFile);
            });
        }

        // รีเซ็ตค่า input เพื่อให้เลือกไฟล์เดิมซ้ำได้
        event.target.value = "";
    };
    useEffect(() => {
        return () => {
            if (thumbnailPreview) {
                URL.revokeObjectURL(thumbnailPreview);
            }
        };
    }, [thumbnailPreview]);
    // button submit ส่งฟอร์ม
    const handlesave = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();

        const formData = new FormData();
        formData.append("summary", formstate.summary);
        formData.append("status", formstate.status);
        formData.append("content", reacteditor ?? "");
        formData.append("catagory", formstate.catagory ?? "");
        formData.append("secondary", JSON.stringify(secondary));
        if (thumbnailFile instanceof File) {
            formData.append("filethumnail", thumbnailFile);
        }
        // ตัวอย่างการยิง API
        try {
            const response = await fetch("/api/courses/secorndarycouse",
                {
                    method: "POST",
                    body: formData
                });
            if (response.ok) {
                const data = await response.json()
                formstate.summary = "";
                formstate.status = "";
                setreacteditor("");
                setThumbnailFile("");
                setThumbnailPreview("");
                if (!data?.signeurl) {
                    setmessage(data?.message);
                }
                if (!thumbnailFile || typeof thumbnailFile === "string") {
                    setmessage("ไม่พบไฟล์รูปภาพสำหรับอัปโหลด");
                    return;
                }
                // API PUT FOR upload file 
                const upload = await fetch(data.signeurl, {
                    method: "PUT",
                    headers: {
                        "Content-Type": thumbnailFile.type || "application/octet-stream"
                    },
                    body: formData.get("filethumnail"),
                })
                if (upload.ok) {
                    setmessage("message:" + data?.message);
                }
                setmessage("message:" + data?.data);
            }

        } catch (err) {
            if (err instanceof Error) {
                console.log(err.message);
            } else {
                console.log(err);
            }
        }
    };
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        สร้างข้อมูลเนื้อหารองในระบบ
                    </h1>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        ข้อมูลเพิ่มเติมจากเนื้อหาหลักเชื่อมโยงเนื้อหารอง
                    </p>
                    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
                        {/* Header */}
                        <form>
                            <div className="border-b border-slate-200 pb-4 mb-6">
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                    สร้างเนื้อหารองในระบบ (Create secorndarycouse)
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    สร้างเนื้อหารองที่ควบคู่กับเนื้อหาหลักในระบบ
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
                                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-4 lg:grid-cols-4">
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
                                        <label htmlFor="catagory" className="text-sm font-semibold text-slate-700">
                                            หมวดหมู่<span className="text-red-500">*</span>
                                        </label>
                                        <select id="catagory"
                                            name="catagory"
                                            value={formstate.catagory}
                                            onChange={handlechangeform}
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
                                            <option>ระบุหมวดหมู่เนื้อหา</option>
                                            <option value="PHP">PHP</option>
                                            <option value="HTML">HTML</option>
                                            <option value="CSS">CSS</option>
                                            <option value="SQL">SQL</option>
                                            <option value="NO SQL">NO SQL</option>
                                            <option value="Javascript/Typescript">Javascript/Typescript</option>
                                            <option value="Kotlin">Kotlin</option>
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
                                        {thumbnailPreview && (
                                            <img
                                                src={thumbnailPreview}
                                                alt="Object Preview"
                                                className="max-h-48 w-auto rounded border object-contain"
                                            />
                                        )}
                                    </div>
                                    {/* เชื่อมโยงเนื้อหารอง */}
                                    <div>
                                        <label htmlFor="detail" className="text-sm font-semibold text-slate-700">
                                            เชื่อมโยงเนื้อหารอง<span className="text-red-500">*</span>
                                        </label>
                                        <select id="countries"
                                            name="secondary"
                                            onChange={handlechangeform}
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
                                            <option>ระบุเชื่อมโยงเนื้อหาไหน</option>
                                            {secondary.map((items, index) => (
                                                <option key={index}>
                                                    {items.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="text-green-500">{message}</div>
                            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                                <button
                                    type="button"
                                    className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium rounded-lg text-sm transition-all text-center"
                                >
                                    ยกเลิก
                                </button>
                                {formstate.summary && formstate.status &&
                                    reacteditor && thumbnailFile ?
                                    <button
                                        type="submit"
                                        onClick={handlesave}
                                        className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium rounded-lg text-sm shadow-sm transition-all text-center"
                                    >
                                        บันทึกเนื้อหาหลัก
                                    </button>
                                    :
                                    <button
                                        type="submit"
                                        disabled
                                        className="w-full sm:w-auto px-6 py-2.5 bg-gray-600 text-white font-medium rounded-lg text-sm shadow-sm transition-all text-center"
                                    >

                                        <LoadingDots />
                                    </button>
                                }

                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}