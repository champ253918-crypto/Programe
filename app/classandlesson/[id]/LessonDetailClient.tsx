// app/classandlesson/[id]/LessonDetailClient.tsx
'use client';

import { useEffect, useState } from 'react';
import { getLessonById, type LessonDetail } from '../[id]/actions';

export default function LessonDetailClient({ id }: { id: string }) {
  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    getLessonById(id)
      .then((data) => {
        if (active) setLesson(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p>กำลังดึงข้อมูล...</p>;
  if (!lesson) return <p>ไม่พบข้อมูลบทเรียนนี้</p>;

  return (
    <div className="p-6">
      <span className="text-sm text-gray-500">{lesson.category}</span>
      <h1 className="text-2xl font-bold mt-1">{lesson.title}</h1>
      <p className="mt-4" dangerouslySetInnerHTML={{ __html: lesson.content }}></p>
    </div>
  );
}