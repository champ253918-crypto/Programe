"use client"
import { redirect } from 'next/navigation';
import { useAdminAuth } from './middleware/middleware';
import { useRouter } from 'next/navigation'
export default function Home() {
   const { dataadmin, isLoading } = useAdminAuth();
   if (isLoading) {
      return <div>กำลังตรวจสอบสิทธิ์...</div>;
   }
   redirect("/admin/dashboard");
}