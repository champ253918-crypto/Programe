import { Container } from "@/components/Container";
import Link from "next/link";
export const Hero = () => {
  return (
    <>
      <Container>
        <div className="flex flex-col items-center justify-center max-w-4xl mx-auto px-4 py-8">
          {/* หัวข้อ */}
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white tracking-wide mb-6">
            รายละเอีดยหมวดหมู่คลาสเรียน
          </h2>

          {/* ข้อความบรรยาย */}
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 text-center leading-relaxed max-w-2xl">
            การเขียนโปรแกรมและการศึกษาและพัฒนาตัวเองในสาย IT
          </p>
        </div>
      </Container>
    </>
  );
}


