"use client";
import { useEffect, useRef } from "react";
import type EditorJS from "@editorjs/editorjs";

export default function PostEditor() {
    const editorRef = useRef<EditorJS | null>(null);
    const holderRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        let cancelled = false;

        (async () => {
            const { default: EditorJSClass } = await import("@editorjs/editorjs");
            const { default: Header } = await import("@editorjs/header");
            const { default: List } = await import("@editorjs/list");
            const { default: Quote } = await import("@editorjs/quote");

            // cleanup รันไปแล้ว หรือมี editor อยู่แล้ว → ไม่สร้างซ้ำ
            if (cancelled || editorRef.current || !holderRef.current) return;

            editorRef.current = new EditorJSClass({
                holder: holderRef.current,
                placeholder: "พิมพ์ / หรือกด Tab เพื่อเลือกบล็อก…",
                tools: { header: Header, list: List, quote: Quote },
            });
        })();

        return () => {
            cancelled = true;
            const ed = editorRef.current;
            editorRef.current = null;
            // destroy ได้หลัง editor พร้อมแล้วเท่านั้น
            ed?.isReady.then(() => ed.destroy()).catch(() => { });
        };
    }, []);

    const handleSave = async () => {
        if (!editorRef.current) return;

        try {
            // เรียกใช้ .save() เพื่อแปลงข้อมูลใน editor เป็น JSON Object
            const outputData = await editorRef.current.save();
            
            console.log("JSON Data:", outputData);
            
            // นำข้อมูลนี้ไปส่ง API เพื่อบันทึกลงฐานข้อมูลได้เลย
            // เช่น: await fetch('/api/posts', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(outputData),
            // });

            alert("บันทึกข้อมูลสำเร็จ! (ดูข้อมูลใน Console)");
        } catch (error) {
            console.error("Saving failed: ", error);
        }
    };
    return (
        // ...
        <div ref={holderRef} className="mx-auto max-w-[680px] font-serif text-[17px]" />
    );
}