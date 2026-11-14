// app/catagory/[slug]/page.tsx

import { Suspense } from "react";
export const instant = false
interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// 1. กำหนดรายการ Slug ทั้งหมดล่วงหน้าเพื่อให้ Next.js ทำ Prerender ได้
export async function generateStaticParams() {
  const categories = [
    { slug: 'php' },
    { slug: 'html' },
    { slug: 'css' },
    { slug: 'sql' },
    { slug: 'no-sql' },
    { slug: 'javascript-typescript' },
    { slug: 'kotlin' },
  ];

  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

// 2. Component หลัก
export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <main className="p-8">
        <Suspense fallback>
        <h1 className="text-3xl font-bold">หมวดหมู่: {slug}</h1>
        <p className="text-gray-600 mt-2">แสดงเนื้อหาสำหรับหมวดหมู่: {slug}</p>
        </Suspense>
    </main>
  );
}