import { prisma } from '@/lib/database';
import { Suspense } from 'react';
import DOMPurify from "isomorphic-dompurify";
async function LessonSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fileall = await prisma.corecontent.findFirst({
    select: {
      title: true,
      detail: true,
      catagory: true,
      status: true,
      thumnailimg_url: true
    },
    where: {
      title: slug
    }
  })
  const cleanHtml = DOMPurify.sanitize(fileall?.detail ?? "");
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <main className="flex-1 p-4 sm:p-6 md:p-8 md:ml-64">
        <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">

          {/* ส่วนรูปภาพหน้าปก (แสดงเฉพาะเมื่อมี URL รูปภาพ) */}
          {fileall?.thumnailimg_url && (
            <div className="w-full aspect-video max-h-[420px] bg-slate-100 overflow-hidden border-b border-slate-100">
              <img
                src={`https://pub-fc22673f271c424cb68d36771116df24.r2.dev/${fileall.thumnailimg_url}`}
                alt={fileall?.title || "Thumbnail"}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
          )}

          {/* ส่วนเนื้อหาหลัก */}
          <div className="p-6 sm:p-8 md:p-10">

            {/* หมวดหมู่ (Category Badge) */}
            {fileall?.catagory && (
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-500/20">
                  {fileall.catagory}
                </span>
              </div>
            )}

            {/* หัวข้อ (Title) */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-snug mb-6">
              {fileall?.title}
            </h1>

            <hr className="border-slate-100 mb-6" />

            {/* เนื้อหา HTML (Content) */}
            <div
              className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
            />
            <span dangerouslySetInnerHTML={{ __html: cleanHtml }} />

          </div>
        </article>
      </main>
    </div>
  )
}

export default function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <main className="flex-1 p-6 md:ml-64">
        <Suspense fallback={<div>กำลังโหลด...</div>}>
          <LessonSlugContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}