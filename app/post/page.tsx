export default function Contentandpost() {
    return (
        <div className="lg:pl-[264px]">
            <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
                {/* ส่วนหัวของหน้าเพจ */}
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base mt-1">
                        ยินดีต้อนรับกลับมา! นี่คือภาพรวมระบบของคุณ
                    </p>
                </div>

                {/* การ์ดหรือเนื้อหาตัวอย่าง (Grid Layout) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-neutral-800 shadow-sm">
                        <h2 className="font-semibold text-lg mb-2">Card 1</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">รายละเอียดข้อมูลตรงกลางส่วนที่ 1</p>
                    </div>

                    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-neutral-800 shadow-sm">
                        <h2 className="font-semibold text-lg mb-2">Card 2</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">รายละเอียดข้อมูลตรงกลางส่วนที่ 2</p>
                    </div>

                    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-neutral-800 shadow-sm">
                        <h2 className="font-semibold text-lg mb-2">Card 3</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">รายละเอียดข้อมูลตรงกลางส่วนที่ 3</p>
                    </div>
                </div>
            </main>
        </div>
    )
}