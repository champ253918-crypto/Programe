"use client"
import Link from "next/link";
import { Accountmenu } from "@/app/data/accountsignmenu";
import { useState } from "react";

export default function Accountnavbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };


    return (
        <div>

            <header className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
                <h1 className="text-xl font-bold">บัญชีผู้ใช้งาน</h1>
                <button
                    onClick={toggleSidebar}
                    className="text-2xl p-1 focus:outline-none hover:text-slate-300 transition-colors"
                    aria-label="Toggle navigation"
                >
                    ☰
                </button>
            </header>
            {
                isOpen && (
                    <div
                        onClick={toggleSidebar}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
                    />
                )
            }

            <aside
                className={`
                fixed top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-white p-5 flex flex-col justify-between
                transition-transform duration-300 ease-in-out
                
                /* หน้าจอใหญ่: แสดงค้างไว้ซ้ายสุดเสมอ */
                md:translate-x-0 
                
                /* หน้าจอเล็ก: เลื่อนซ่อน/แสดง ตาม state isOpen */
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                <div>
                    {/* ส่วนหัว Sidebar */}
                    <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-700">
                        <h2 className="text-2xl font-bold tracking-wide">ข้อมูลบัญชีผู้ใช้งาน</h2>
                        {/* ปุ่มปิดในมือถือ */}
                        <button
                            onClick={toggleSidebar}
                            className="md:hidden text-gray-400 hover:text-white text-xl p-1"
                        >
                            ✕
                        </button>
                    </div>

                    {/* รายการเมนูหลัก */}
                    <nav className="w-full overflow-y-auto">
                        <ul className="space-y-2">
                            {Accountmenu.map((item, index) => (
                                <div key={index}>
                                    <a
                                        href={item.link}
                                        onClick={() => setIsOpen(false)} // ปิดเมนูเมื่อกดเลือกในมือถือ
                                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
                                    >
                                        <span className="text-lg">{item.label}</span>
                                    </a>
                                    {item.children?.map((items, index) => (
                                        <li key={index} className="py-2 px-7">
                                            <Link
                                            className="hover:text-slate-300 focus:outline-none"
                                                href={items.link}
                                            >
                                                {items.label}
                                            </Link>
                                        </li>
                                    ))}
                                </div>
                            ))}
                        </ul>
                    </nav>
                </div>
            </aside>
        </div>
    )
}