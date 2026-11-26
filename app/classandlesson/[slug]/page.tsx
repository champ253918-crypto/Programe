import { Suspense } from 'react';

async function LessonSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // นำ slug ไปหาใน db
  return <div className='p-25 pl-60'>กำลังดูบทเรียนรหัส: {slug}</div>;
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
          test
          <LessonSlugContent params={params} />
        </main>
      </div>
    </Suspense>
  );
}