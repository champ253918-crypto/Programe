
export default function Featuredskills() {
    return (
        <section className="max-w-6xl mx-auto px-8 py-2 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white">Featured Skills / Tech Stack</h2>

            {/* ใช้ Grid ในการจัดเรียง และ gap-6 สำหรับเว้น space ระหว่างการ์ด */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">

                {/* PHP Card */}
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-blue-500 rounded-full"></span> ภาษา PHP
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        การพัฒนาทักษะการเขียนโปรแกรมด้วยภาษา PHP เรียนรู้เกี่ยวกับหลักการและไวยากรณ์ Error ต่างๆ
                        ฟังชั่น , ตัวแปร , เงื่อนไข , การทำซ้ำ , เครื่องหมายดำเนินการ
                    </p>
                </div>

                {/* HTML Card */}
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-orange-500 rounded-full"></span> HTML
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                       เรียนรู้ syntax ของภาษาเว็บ HTML สำหรับการพัฒนาโครงสร้างหน้าเว็บไซต์ เช่น Tag div ,
                       tag P เป้นต้น.
                    </p>
                </div>

                {/* CSS Card */}

                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-purple-500 rounded-full"></span> CSS
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        เรียนรู้คำสั่งในการใช้งานตกแต่งหน้าเว็บด้วย class , id และคำสั่งพื้นฐานตกแต่งหน้าเว็บและจัด
                        layout หน้าเว็บ
                    </p>
                </div>
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-white rounded-full"></span> SQL
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        เรียนรู้การสร้างฐานข้อมูลและคำสั่งพื้นฐานเกี่ยวกับฐานข้อมูลที่จำเป็นต้องรู้และความสัมพันของตาราง
                    </p>
                </div>
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-emerald-400 rounded-full"></span> NO SQL
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        เรียนู้คำสั่งพื้นฐานการใช้งาน NO SQL หรือระบบฐานข้อมูลที่ใช้ข้อมูลต้นไม้ในการจัดเก็บด้วย Mongodb
                    </p>
                </div>
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-emerald-400 rounded-full"></span> Javascript
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        เรียนรู้การเขียนลูกเล่นให้หน้าเว็บไซต์ ให้มีลูกเล่นและปฎิสัมพันธิ์กับผู้ใช้งานด้วย Javascript 
                        เช่น เมื่อกดปุ่มจะเกิดเหตุการอะไรเกิดขึ้น
                    </p>
                </div>
                <div className="bg-[#111827] border border-gray-800 p-6 rounded-xl hover:border-indigo-500 transition duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <span className="w-3 h-3 bg-violet-600 rounded-full"></span> KOTLIN
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        เรียนรู้ภาษาสำหรับการพัฒนาแอพพริเคชั่น Mobile ด้วยภาษา KOTLIN
                    </p>
                </div>

            </div>
        </section>
    );


}