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
    select:{
      title:true,
      detail:true,
      catagory:true,
      status:true,
    },
    where:{
      title:slug
    }
  })
  const cleanHtml = DOMPurify.sanitize(fileall?.detail ?? "");
  console.log(fileall);
  
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        หัวข้อ : {fileall?.title}
                    </h1>
                    <span dangerouslySetInnerHTML={{__html:fileall?.detail}} />
                </div>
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
    <Suspense fallback={<div>กำลังโหลด...</div>}>
      <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
        <main className="flex-1 p-6 md:ml-64">
          <LessonSlugContent params={params} />
        </main>
      </div>
    </Suspense>
  );
}