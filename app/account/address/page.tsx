"use client"
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
// typeofaddress
interface addresstype {
    data?: {
        addressLine: string;
        district: string;
        phone: string;
        postalCode: string;
        province: string;
        recipientName: string;
        subdistrict: string;
        user: {
            userid?: number; // ถ้ามี userid ด้วย เติมไว้ได้ครับ
            email: string;
        };
    };
}
export default function Accountaddress() {
    // state object address
    const [addressfordata, setAddressdata] = useState<addresstype | null>(null);
    // router redirect
    const router = useRouter();
    // get address form useeffect 
    useEffect(() => {
        const addressforuser = async () => {
            await axios.get("/api/profile/account/address")
                .catch((err) => {
                    if (err instanceof Error) {
                        console.log("Error log :" + err.message);
                    }
                })
                .then((data) => {
                    if (!data) {
                        router.push("/");
                    }
                    setAddressdata(data?.data)
                })
        }
        addressforuser();
    }, [])

    // onchange value
    const handlechangefield = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setAddressdata((prev) => ({ ...prev, [name]: value }));
    }
    // event address update db
    const handleupdate = (event: React.MouseEvent<HTMLSpanElement, MouseEvent>) => {
        event.preventDefault();
        const updateaddress = async () => {
            console.log(addressfordata);
            await axios.post("/api/profile/account/address", addressfordata?.data)
                .catch((err) => {
                    if (err instanceof Error) {
                        console.log("Error log :" + err.message);
                    }
                })
                .then((data) => {
                    if (!data) {
                        router.push("/");
                    }
                    console.log(data);
                })
        }
        updateaddress();
    }
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
            <main className="flex-1 p-6 md:ml-64">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                        ข้อมูลที่อยู่
                    </h1>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        นี่คือรายละเอียดข้อมูลที่อยู่ของคุณ
                    </p>

                    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
                        {/* Header */}
                        <div className="border-b border-slate-200 pb-4 mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                รายละเอียดเพิ่มเติมเกี่ยวกับที่อยู่
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                กรอกข้อมูลที่ต้องการแก้ไข แล้วกดบันทึกเพื่ออัปเดตระบบ
                            </p>
                        </div>

                        <form className="space-y-6">
                            {/* Section 1: ข้อมูลทั่วไป (Grid 1 คอลัมน์บนมือถือ / 3 คอลัมน์บนจอใหญ่) */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

                                {/* ชื่อผู้ใช้งาน (Read-only หรือ Edit ได้) */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="username" className="text-sm font-semibold text-slate-700">
                                        บ้านเลขที่<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="addressLine"
                                        name="addressLine"
                                        onChange={handlechangefield}
                                        placeholder="กรอกชื่อผู้ใช้งาน"
                                        value={addressfordata?.data?.addressLine || ""}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="salesAmount" className="text-sm font-semibold text-slate-700">
                                        สถานที่พักอาศัย<span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative rounded-lg">
                                        <input
                                            type="text"
                                            id="recipientName"
                                            name="recipientName"
                                            placeholder="กรุณาระบุสถานที่พักอาศัย"
                                            value={addressfordata?.data?.recipientName || ""}
                                            onChange={handlechangefield}
                                            className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>

                                {/* จำนวนคำสั่งซื้อ */}
                                <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
                                    <label htmlFor="dateofbirth" className="text-sm font-semibold text-slate-700">
                                        วันเดือนปีเกิด
                                    </label>
                                    <div className="relative rounded-lg">
                                        <input
                                            type="text"
                                            id="subdistrict"
                                            name="subdistrict"
                                            placeholder="กรุณาระบุสถานที่พักอาศัย"
                                            value={addressfordata?.data?.subdistrict || ""}
                                            onChange={handlechangefield}
                                            className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: รายละเอียดเพิ่มเติม (Grid 1 คอลัมน์บนมือถือ / 2 คอลัมน์บน Tabletขึ้นไป) */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

                                {/* สถานะ */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="status" className="text-sm font-semibold text-slate-700">
                                        เขต/แขวง
                                    </label>
                                    <input
                                        type="text"
                                        id="district"
                                        name="district"
                                        placeholder="0"
                                        value={addressfordata?.data?.district || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>

                                {/* วันที่มีผล */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="address" className="text-sm font-semibold text-slate-700">
                                        จังหวัด
                                    </label>
                                    <input
                                        type="text"
                                        id="province"
                                        name="province"
                                        placeholder="กรุณาระบุจังหวัด"
                                        value={addressfordata?.data?.province || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="address" className="text-sm font-semibold text-slate-700">
                                        รหัสไปรษณี
                                    </label>
                                    <input
                                        type="text"
                                        id="postalcode"
                                        name="postalcode"
                                        placeholder="กรุณาระบุรหัสไปรษณี"
                                        value={addressfordata?.data?.postalCode || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="address" className="text-sm font-semibold text-slate-700">
                                        หมายเลขโทรศัพท์
                                    </label>
                                    <input
                                        type="text"
                                        id="phone"
                                        name="phone"
                                        placeholder="กรุณาระบุหมายเลขโทรศัพท์"
                                        value={addressfordata?.data?.phone || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Textarea หมายเหตุ */}
                            <div className="flex flex-col gap-1.5">

                            </div>

                            {/* Action Buttons (เรียงแนวตั้งในมือถือ / แนวนวนขวาในจอใหญ่) */}
                            <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                                <button
                                    type="button"
                                    className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium rounded-lg text-sm transition-all text-center"
                                >
                                    ยกเลิก
                                </button>
                                <button
                                    type="submit"
                                    onClick={handleupdate}
                                    className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium rounded-lg text-sm shadow-sm transition-all text-center"
                                >
                                    บันทึกการเปลี่ยนแปลง
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}