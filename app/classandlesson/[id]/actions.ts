// app/classandlesson/actions.ts
'use server';

import { prisma } from "@/lib/database";
import DOMPurify from 'isomorphic-dompurify';
// ตัวอย่าง type ข้อมูลบทเรียน ปรับให้ตรงกับตารางใน DB ของคุณ
export type LessonDetail = {
  id: number | string;
  title: string;
  category: string;
  content: string;
};

export async function getLessonById(id: string): Promise<LessonDetail | null> {
  // แปลง id ถ้าใน DB เป็นตัวเลข (เช่น SERIAL / INT)
  const numericId = Number(id);
  if (Number.isNaN(numericId)) return null;

  // ตัวอย่าง: แทนที่ด้วยการ query DB จริงของคุณ เช่น Prisma / Drizzle / pg / mysql2
  const lesson = await prisma.corecontent.findUnique({ where: { id: numericId } });
  // ล้างแท็กอันตรายออกก่อน
  const cleanHtml = DOMPurify.sanitize(lesson?.detail as string);
  return {
    id: numericId,
    title:lesson?.title as string,
    category:lesson?.catagory as string,
    content:cleanHtml,
  };
}