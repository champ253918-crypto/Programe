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
  
  return <span dangerouslySetInnerHTML={{ __html: cleanHtml }} />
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