// app/about/page.tsx (สำหรับ Next.js App Router + Tailwind CSS)
"use client";

import React, { useState } from "react";

export default function AboutPage() {
  const [imgSrc, setImgSrc] = useState(
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
  );
  const [modalContent, setModalContent] = useState<{
    title: string;
    description: string;
  } | null>(null);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* กล่อง Card ตรงกลาง */}
      <div id="about" className="max-w-6xl w-full bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* ส่วนรูปภาพ (ด้านบนบนมือถือ / ด้านซ้ายบนหน้าจอใหญ่) */}
        <div className="md:col-span-5 relative h-64 md:h-auto bg-slate-200">
          <img
            src={imgSrc}
            alt="เกี่ยวกับทีมของเรา"
            onError={() =>
              setImgSrc("https://placehold.co/600x800/e2e8f0/475569?text=Example+Image")
            }
            className="w-full h-full object-cover"
          />
        </div>

        {/* ส่วนรายละเอียดและปุ่ม (ด้านขวา) */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <span className="inline-block w-fit px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full">
            About Us
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 leading-tight">
            เรามุ่งสร้างและพัฒนาเนื้อหาการเรียนรู้ใหม่ๆ เพื่อยุคสมัยใหม่ในการเรียนรู้ผ่านตัวอักษร
          </h1>

          <p className="text-slate-600 text-base leading-relaxed mb-6">
            เราคือบุคคลผู้พัฒนาระบบการเรียนรู้จาก Minedev เพื่อสร้างเนื้อหาสำหรับการพัฒนาตัวเอง
            และทักษะในสังคมยุคใหม่ ให้เกิดการคิดวิเคราะห์
          </p>
          {/* กลุ่มปุ่มกด */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() =>
                setModalContent({
                  title: "ติดต่อทีมงานของเรา",
                  description:
                    "สามารถส่งอีเมลมาที่ contact@example.com หรือโทร 02-123-4567 ในวันจันทร์ - ศุกร์ เวลา 09:00 - 18:00 น.",
                })
              }
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              ติดต่อเราเลย
            </button>

            <button
              onClick={() =>
                setModalContent({
                  title: "ข้อมูลเพิ่มเติมเกี่ยวกับเรา",
                  description:
                    "เรามีบริการครบวงจรตั้งแต่การออกแบบ UX/UI, พัฒนา Web Application ด้วย Next.js ไปจนถึงการดูแลระบบ Cloud Server",
                })
              }
              className="px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              ดูข้อมูลเพิ่มเติม
            </button>
          </div>
        </div>
      </div>

      {/* Modal ป๊อปอัป */}
      {modalContent && (
        <div
          onClick={() => setModalContent(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl border border-slate-100"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              {modalContent.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {modalContent.description}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setModalContent(null)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}