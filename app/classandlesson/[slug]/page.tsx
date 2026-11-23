import { Suspense } from 'react';

async function LessonSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <div className='p-25 pl-60'>กำลังดูบทเรียนรหัส: {slug}</div>;
}

export default function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div>กำลังโหลด...</div>}>
      <LessonSlugContent params={params} />
    </Suspense>
  );
}