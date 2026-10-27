"use client"
import React, { useState } from "react"


export default function Inputfile() {
    // state file
    const [fileSelected, setFileSelected] = useState<File>();

    // event after select file
    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = event.target.files;

        if (!fileList) return;

        setFileSelected(fileList[0]);
    };
    // function upload
    const uploadFile = async (e: React.MouseEvent<HTMLSpanElement, MouseEvent>) => {
        e.preventDefault();

        if (!fileSelected) return;

        try {
            const response = await fetch(`/api/get-signed-url?key=${encodeURIComponent(fileSelected.name)}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "ไม่สามารถขอ Presigned URL ได้");
            }

            const presignedUrl = data.url; // URL ที่ได้จาก Backend
            console.log(presignedUrl);
            // ขั้นตอนที่ 2: อัพโหลดไฟล์ขึ้น Cloud (R2/S3) โดยตรงด้วย PUT Method
            const uploadResponse = await fetch(presignedUrl, {
                method: "PUT",
                body: fileSelected, // ส่งไฟล์ดิบๆ ไปเลย ไม่ต้องใส่ FormData
            });

            if (!uploadResponse.ok) {
                throw new Error("อัพโหลดไฟล์ขึ้น Cloud ไม่สำเร็จ");
            }

            console.log("อัพโหลดสำเร็จเรียบร้อย!");
            // TODO: ทำอะไรต่อ เช่น บันทึก URL ของรูปภาพลงฐานข้อมูลของเว็บเรา

        } catch (error) {
            console.error("เกิดข้อผิดพลาด:", error);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-6 bg-white border border-gray-200 rounded-2xl shadow-sm dark:bg-gray-500 dark:border-gray-700">

            {/* Input File */}
            <input
                id="dropzone-file"
                type="file"
                onChange={handleFileSelect}
                name="image"
                className="block w-full text-sm text-gray-500
      file:mr-4 file:py-2.5 file:px-4
      file:rounded-full file:border-0
      file:text-sm file:font-semibold
      file:bg-indigo-50 file:text-indigo-700
      hover:file:bg-indigo-100
      cursor-pointer border border-gray-300 rounded-lg bg-gray-50 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
            />

            {/* แสดงชื่อไฟล์ (ถ้ามี) */}
            {fileSelected?.name && (
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 truncate max-w-xs">
                    📄 ไฟล์ที่เลือก: <span className="font-medium text-indigo-600 dark:text-indigo-400">{fileSelected.name}</span>
                </p>
            )}

            {/* ปุ่มอัปโหลด */}
            <button
                type="button"
                onClick={uploadFile}
                className="w-full mt-4 relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 rounded-xl group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 transition-all shadow-md"
            >
                <span className="w-full text-center relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-[10px] group-hover:bg-opacity-0">
                    อัพโหลดไฟล์
                </span>
            </button>

        </div>
    )
}