
export default function Account() {
    
    return (

        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            
            <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        ข้อมูลบัญชีผู้ใช้งาน
                    </h1>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        นี่คือรายละเอียดข้อมูลบัญชีผู้ใช้งานในระบบ
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-semibold text-slate-700">ผู้ใช้งาน</h3>
                            <p className="text-2xl font-bold text-indigo-600 mt-2">1,250</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-semibold text-slate-700">ยอดขาย</h3>
                            <p className="text-2xl font-bold text-emerald-600 mt-2">฿45,000</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-semibold text-slate-700">คำสั่งซื้อ</h3>
                            <p className="text-2xl font-bold text-amber-600 mt-2">89</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>

    )
}