import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PopupWidget } from "@/components/PopupWidget";


const inter = Kanit({
  subsets: ['thai'],
  weight: '400',
});

export const metadata: Metadata = {
  title: "เรียนนอกห้อง",
  description: "เนื้อหาการเรียนรู้นอกห้องเรียน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={inter.className}>
          {children}
          <Footer/>
      </body>
    </html>
  );
}
