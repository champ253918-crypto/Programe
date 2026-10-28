"use client"
import { Tapmenupost } from "@/app/data/tapmenupost"
import Link from "next/link"
import { useState } from "react"

export default function Sidebar() {
    const [openmenu, setopenmenu] = useState<boolean>(false)

    return (
        <div>

            <nav className="relative transition-all">
                {/* ปุ่ม Toggle (Hamburger / Close) */}
                <button
                    onClick={() => setopenmenu(!openmenu)}
                    type="button"
                    aria-expanded={openmenu}
                    aria-label="Toggle Menu"
                    className="inline-flex items-center justify-center p-2 rounded-lg md:hidden text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                    {openmenu ? (
                        /* ไอคอนปิด (X) */
                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    ) : (
                        /* ไอคอนแฮมเบอร์เกอร์ */
                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    )}
                </button>

                {/* เมนูแบบ Slide ออกมาจากด้านซ้าย (Mobile Sidebar Drawer) */}
                {openmenu && (
                    <>
                        {/* ฉากหลังมืด (Overlay) เมื่อเปิดเมนู เพื่อให้โฟกัสที่เมนู (คลิกเพื่อปิดได้) */}
                        <div
                            className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                            onClick={() => setopenmenu(false)}
                        />

                        {/* ตัวกล่องเมนูที่จะเลื่อนออกมาจากซ้าย */}
                        <div className="fixed top-0 left-0 h-full w-[280px] max-w-[80%] p-6 md:hidden bg-white dark:bg-gray-900 shadow-2xl border-r border-slate-200 dark:border-neutral-700 z-50 flex flex-col">

                            {/* ส่วนหัวของเมนู (โลโก้ หรือปุ่มปิดด้านในเพิ่มเติมถ้าต้องการ) */}
                            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-neutral-800">
                                <span className="font-bold text-lg text-slate-800 dark:text-slate-100">Menu</span>
                                <button
                                    onClick={() => setopenmenu(false)}
                                    className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* รายการเมนู */}
                            <ul className="flex flex-col space-y-1 w-full overflow-auto">
                                {Tapmenupost.map((item,index)=>(
                                    <li key={index}>
                                        <Link
                                            href={item.link}
                                            onClick={() => setopenmenu(false)}
                                            className="block px-3 py-2.5 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-md transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                        {item.children.map((items,index)=>(
                                            <ul key={index} className="text-white pl-6 p-2">
                                                <Link href={items.link} >
                                                    {items.label}
                                                </Link>
                                            </ul>
                                        ))}
                                    </li>
                                ))}
                                
                            </ul>
                        </div>
                    </>
                )}
            </nav>
            {/* desktop */}

            <aside className="hidden lg:block bg-white dark:bg-gray-900 border-r border-slate-300 dark:border-neutral-700 lg:w-full h-full fixed top-0 left-0 max-w-[264px] py-6 px-4 overflow-auto">
                <div className="mb-6 px-3 text-white text-3xl">
                    Dev space
                </div>

                <nav aria-label="Primary sidebar navigation z-500">
                    {Tapmenupost.map((section, sectionIndex) => (
                        <div key={sectionIndex} className={sectionIndex > 0 ? "mt-6" : undefined}>
                            {section.label && (
                                <div className="text-blue-700 dark:text-slate-50 text-sm font-semibold px-3">
                                    {section.label}
                                </div>
                            )}

                            <ul className={`mt-2 space-y-0.5 text-sm text-white dark:text-slate-400 font-medium`}>
                                {section.children.map((item) => (
                                    <li key={item.label} className="pl-4">
                                        <a
                                            href={item.link}
                                            className="block hover:text-slate-900 text-white hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-md px-3 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </aside>
        </div>
    )
}