"use client"
import dynamic from "next/dynamic";
import React, { HtmlHTMLAttributes, useState } from "react";
const PostEditor = dynamic(() => import("@/components/PostEditor/PostEditor"), {
    ssr: false,
    loading: () => <p>กำลังโหลดตัวแก้ไข…</p>,
});
export default function Createpost() {
    const[titlestate , settitlestate] = useState<string | undefined>("");
    const handleonchang = (event:React.ChangeEvent<HTMLInputElement>) =>{
        settitlestate(event.target.value);
    }
    return (
        <div className="flex min-h-[calc(100vh-40px)] lg:pl-70 text-white">
            <div className="min-w-0 flex-1 px-3 pb-16 pt-4 lg:px-5">
                <div className="mb-3.5 flex flex-wrap items-center gap-3">
                    <h1 className="text-[23px] font-normal">เพิ่มบทความใหม่</h1>
                    <button id="btnNew"
                        className="rounded border border-wp px-3 py-1 text-wp hover:border-wp-dark hover:text-wp-dark dark:border-wp-light dark:text-wp-light">+
                        เริ่มใหม่</button>
                </div>

                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
                    <div>
                        <input
                            name="title"
                            value={titlestate}
                            onChange={handleonchang}
                            type="text" placeholder="ใส่หัวข้อบทความที่นี่"
                            className="w-full rounded border border-[#dcdcde] bg-white px-3.5 py-2.5 text-[26px] font-semibold outline-none focus:border-wp focus:ring-1 focus:ring-wp dark:border-[#363d43] dark:bg-[#1e2327]" />
                        <div className="mb-3 mt-1.5 break-all px-0.5 text-[13px] text-[#646970] dark:text-[#9aa1a8]">ลิงก์ถาวร: <code
                            id="slug" className="text-wp dark:text-wp-light">https://example.com/blog/…</code></div>

                        <div className="relative z-[1] -mb-px flex gap-0.5">
                            <button data-t="edit" data-on="true"
                                className="tab rounded-t border border-[#dcdcde] bg-[#f0f0f1] px-3.5 py-1.5 text-[#646970] data-[on=true]:border-b-white data-[on=true]:bg-white data-[on=true]:text-inherit dark:border-[#363d43] dark:bg-[#101517] dark:data-[on=true]:border-b-[#1e2327] dark:data-[on=true]:bg-[#1e2327]">
                                ภาพ
                            </button>
                            <button data-t="preview" data-on="false"
                                className="tab rounded-t border border-[#dcdcde] bg-[#f0f0f1] px-3.5 py-1.5 text-[#646970] data-[on=true]:border-b-white data-[on=true]:bg-white data-[on=true]:text-inherit dark:border-[#363d43] dark:bg-[#101517] dark:data-[on=true]:border-b-[#1e2327] dark:data-[on=true]:bg-[#1e2327]">
                                ตัวอย่าง
                            </button>
                            <button data-t="json" data-on="false"
                                className="tab rounded-t border border-[#dcdcde] bg-[#f0f0f1] px-3.5 py-1.5 text-[#646970] data-[on=true]:border-b-white data-[on=true]:bg-white data-[on=true]:text-inherit dark:border-[#363d43] dark:bg-[#101517] dark:data-[on=true]:border-b-[#1e2327] dark:data-[on=true]:bg-[#1e2327]">
                                JSON
                            </button>
                        </div>

                        {/* ตรงนี้เป็นตัวแสดงและเขียน editorjs */}
                        <div
                            className="min-h-[420px] rounded-b rounded-tr border border-[#dcdcde] bg-white px-4 py-6 dark:border-[#363d43] dark:bg-[#1e2327]">
                            <div id="p-edit">
                                {/* Editor */}
                                <PostEditor />
                            </div>
                            <div id="p-preview" className="hidden">
                                <article id="previewBox" className="mx-auto max-w-[680px] font-serif text-lg leading-[1.9]"></article>
                            </div>
                            <div id="p-json" className="hidden">
                                <pre id="jsonBox"
                                    className="max-h-[560px] overflow-auto rounded bg-wp-bar p-3.5 font-mono text-xs leading-normal text-[#b6e3ff]"></pre>
                            </div>
                        </div>

                        <div className="flex justify-between px-0.5 py-1.5 text-xs text-[#646970] dark:text-[#9aa1a8]">
                            <span id="wc">จำนวนคำ: 0</span><span id="saved">ยังไม่ได้บันทึก</span>
                        </div>
                        <p className="mx-0.5 mt-1 text-xs text-[#646970] dark:text-[#9aa1a8]">เคล็ดลับ: กด <b>Tab</b>
                            หรือพิมพ์ในบรรทัดว่างแล้วคลิกปุ่ม <b>+</b> เพื่อเพิ่มบล็อก (หัวข้อ รายการ ตาราง โค้ด คำพูด ฯลฯ)</p>
                    </div>

                    <aside className="space-y-3.5">
                        <section className="rounded border border-[#dcdcde] bg-white dark:border-[#363d43] dark:bg-[#1e2327]">
                            <h3 className="border-b border-[#dcdcde] px-3 py-2.5 text-sm font-semibold dark:border-[#363d43]">เผยแพร่</h3>
                            <div className="space-y-1 p-3">
                                <div className="flex items-center justify-between"><span>สถานะ:</span><b id="stText">แบบร่าง</b></div>
                                <div className="flex items-center justify-between gap-2"><span>การมองเห็น:</span>
                                    <select id="vis" className="rounded border border-[#dcdcde] bg-transparent px-2 py-1 dark:border-[#363d43]">
                                        <option className="text-black">สาธารณะ</option>
                                        <option className="text-black">ส่วนตัว</option>
                                        <option className="text-black">มีรหัสผ่าน</option>
                                    </select>
                                </div>
                                <div className="flex items-center justify-between"><span>กำหนดเวลา:</span><b id="dateText">ทันที</b></div>
                            </div>
                            <div
                                className="flex items-center justify-between border-t border-[#dcdcde] bg-black/5 px-3 py-2.5 dark:border-[#363d43] dark:bg-white/5">
                                <button id="btnDraft"
                                    className="rounded border border-wp px-3 py-1 text-wp hover:border-wp-dark hover:text-wp-dark dark:border-wp-light dark:text-wp-light">บันทึกแบบร่าง</button>
                                <button id="btnPub"
                                    className="rounded border border-wp bg-wp px-3 py-1 text-white hover:bg-wp-dark">เผยแพร่</button>
                            </div>
                        </section>

                        <section className="rounded border border-[#dcdcde] bg-white dark:border-[#363d43] dark:bg-[#1e2327]">
                            <h3 className="border-b border-[#dcdcde] px-3 py-2.5 text-sm font-semibold dark:border-[#363d43]">หมวดหมู่</h3>
                            {/* หมวดหมู่ */}
                            <div className="space-y-0.5 p-3">
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-wp" /> ทั่วไป</label>
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-wp" /> เทคโนโลยี</label>
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-wp" /> ไลฟ์สไตล์</label>
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-wp" /> รีวิว</label>
                            </div>
                        </section>
                        {/* แท็ก */}
                        <section className="rounded border border-[#dcdcde] bg-white dark:border-[#363d43] dark:bg-[#1e2327]">
                            <h3 className="border-b border-[#dcdcde] px-3 py-2.5 text-sm font-semibold dark:border-[#363d43]">แท็ก</h3>
                            <div className="p-3">
                                <input id="tagIn" type="text" placeholder="พิมพ์แล้วกด Enter"
                                    className="w-full rounded border border-[#dcdcde] bg-transparent px-2 py-1.5 dark:border-[#363d43]" />
                                <div id="chips" className="mt-2 flex flex-wrap gap-1.5"></div>
                            </div>
                        </section>
                        {/* รูปภาพ */}
                        <section className="rounded border border-[#dcdcde] bg-white dark:border-[#363d43] dark:bg-[#1e2327]">
                            <h3 className="border-b border-[#dcdcde] px-3 py-2.5 text-sm font-semibold dark:border-[#363d43]">รูปเด่น</h3>
                            <div className="p-3">
                                <div id="feat"
                                    className="mb-2 grid h-[120px] place-items-center rounded border border-dashed border-[#dcdcde] bg-cover bg-center text-[#646970] dark:border-[#363d43] dark:text-[#9aa1a8]">
                                    ยังไม่มีรูป</div>
                                <input id="featUrl" type="text" placeholder="วางลิงก์รูปภาพ (URL)"
                                    className="w-full rounded border border-[#dcdcde] bg-transparent px-2 py-1.5 dark:border-[#363d43]" />
                            </div>
                        </section>
                        {/* ข้อความสรุปแบบไม่บังคับ */}
                        <section className="rounded border border-[#dcdcde] bg-white dark:border-[#363d43] dark:bg-[#1e2327]">
                            <h3 className="border-b border-[#dcdcde] px-3 py-2.5 text-sm font-semibold dark:border-[#363d43]">ข้อความสรุป
                            </h3>
                            <div className="p-3"><textarea id="excerpt" placeholder="เขียนสรุปสั้นๆ (ไม่บังคับ)"
                                className="w-full rounded border border-[#dcdcde] bg-transparent px-2 py-1.5 dark:border-[#363d43]"></textarea>
                            </div>
                        </section>
                    </aside>
                </div>
            </div>
        </div>
    )
}