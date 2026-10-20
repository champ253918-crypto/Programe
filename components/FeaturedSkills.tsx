
export default function Featuredskills() {
    return (
        <section className="max-w-6xl mx-auto px-8 py-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white">Featured Skills / Tech Stack</h2>

            {/* ใช้ Grid ในการจัดเรียง และ gap-6 สำหรับเว้น space ระหว่างการ์ด */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">

                {/* Next.js Card */}
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-indigo-500 rounded-full"></span> Next.js
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        ใช้พัฒนา Web Application ฝั่ง Frontend แบบ Full-Stack/Server-Side Rendering (SSR & SSG) เน้นประสิทธิภาพความเร็วสูง, SEO-friendly และประสบการณ์ใช้งานที่ดีเยี่ยม (UI/UX)
                    </p>
                </div>

                {/* PHP Card */}
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-blue-500 rounded-full"></span> PHP
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        เชี่ยวชาญการพัฒนาฝั่ง Backend และการสร้าง RESTful APIs รวมถึงการจัดการ Business Logic ฝั่งเซิร์ฟเวอร์ด้วยความเสถียร
                    </p>
                </div>

                {/* MySQL Card */}
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-orange-500 rounded-full"></span> MySQL
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        ออกแบบโครงสร้างฐานข้อมูลเชิงสัมพันธ์ (Relational Database) ที่มีประสิทธิภาพ, เขียน Complex Queries และจัดการข้อมูลด้วยความปลอดภัย
                    </p>
                </div>

            </div>
        </section>
    );


}