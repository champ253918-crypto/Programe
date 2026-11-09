"use client"
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
// typeofaddress
interface AddressType {
    addressLine: string;
    district: string;
    phone: string;
    postalCode: string;
    province: string;
    recipientName: string;
    subdistrict: string;
    user?: {
        userid?: number;
        email: string;
    };
}
export default function Accountaddress() {
    const [addressData, setAddressData] = useState<AddressType | null>(null);
    const router = useRouter();

    // ดึงข้อมูล Address เมื่อ Component โหลด
    useEffect(() => {
        const fetchAddress = async () => {
            try {
                const res = await axios.get("/api/profile/account/address");
                // สมมติโครงสร้าง API ตอบกลับมาเป็น { data: { addressLine: ..., ... } }
                if (!res || !res.data) {
                    router.push("/");
                    return;
                }
                // ดึงเฉพาะส่วนข้อมูลข้างในมาเก็บใน state
                setAddressData(res.data.data || res.data);
            } catch (err) {
                if (err instanceof Error) {
                    console.log("Error log :" + err.message);
                }
                router.push("/");
            }
        };
        fetchAddress();
    }, [router]);

    // จัดการการเปลี่ยนแปลงค่าในฟอร์ม (ให้อัปเดตข้อมูลข้างใน State โดยตรง)
    const handlechangefield = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setAddressData((prev) => prev ? { ...prev, [name]: value } : null);
    };

    // ส่งข้อมูลอัปเดตไปยัง Backend
    const handleupdate = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        try {
            console.log("Data to update:", addressData);
            const res = await axios.post("/api/profile/account/address", addressData);
            console.log("Update success:", res.data);
            // แจ้งเตือนหรือเปลี่ยนหน้าตามต้องการ
        } catch (err) {
            if (err instanceof Error) {
                console.log("Error log :" + err.message);
            }
        }
    };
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
                        <div className="border-b border-slate-200 pb-4 mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                รายละเอียดเพิ่มเติมเกี่ยวกับที่อยู่
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                กรอกข้อมูลที่ต้องการแก้ไข แล้วกดบันทึกเพื่ออัปเดตระบบ
                            </p>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

                                {/* บ้านเลขที่ / Address Line */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="addressLine" className="text-sm font-semibold text-slate-700">
                                        บ้านเลขที่<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="addressLine"
                                        name="addressLine"
                                        onChange={handlechangefield}
                                        placeholder="กรอกบ้านเลขที่"
                                        value={addressData?.addressLine || ""}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                    />
                                </div>

                                {/* สถานที่พักอาศัย / Recipient Name */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="recipientName" className="text-sm font-semibold text-slate-700">
                                        สถานที่พักอาศัย<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="recipientName"
                                        name="recipientName"
                                        placeholder="กรุณาระบุสถานที่พักอาศัย"
                                        value={addressData?.recipientName || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                    />
                                </div>

                                {/* ตำบล / Sub-district */}
                                <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
                                    <label htmlFor="subdistrict" className="text-sm font-semibold text-slate-700">
                                        ตำบล / แขวง
                                    </label>
                                    <input
                                        type="text"
                                        id="subdistrict"
                                        name="subdistrict"
                                        placeholder="กรุณาระบุตำบล"
                                        value={addressData?.subdistrict || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                {/* เขต / District */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="district" className="text-sm font-semibold text-slate-700">
                                        เขต / อำเภอ
                                    </label>
                                    <input
                                        type="text"
                                        id="district"
                                        name="district"
                                        placeholder="กรุณาระบุเขต/อำเภอ"
                                        value={addressData?.district || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>

                                {/* จังหวัด / Province */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="province" className="text-sm font-semibold text-slate-700">
                                        จังหวัด
                                    </label>
                                    <input
                                        type="text"
                                        id="province"
                                        name="province"
                                        placeholder="กรุณาระบุจังหวัด"
                                        value={addressData?.province || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>

                                {/* รหัสไปรษณีย์ / Postal Code */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="postalCode" className="text-sm font-semibold text-slate-700">
                                        รหัสไปรษณีย์
                                    </label>
                                    <input
                                        type="text"
                                        id="postalCode"
                                        name="postalCode" // แก้ไขชื่อ name ให้ตรงกับ Interface
                                        placeholder="กรุณาระบุรหัสไปรษณีย์"
                                        value={addressData?.postalCode || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>

                                {/* หมายเลขโทรศัพท์ / Phone */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                                        หมายเลขโทรศัพท์
                                    </label>
                                    <input
                                        type="text"
                                        id="phone"
                                        name="phone"
                                        placeholder="กรุณาระบุหมายเลขโทรศัพท์"
                                        value={addressData?.phone || ""}
                                        onChange={handlechangefield}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => router.push('/')}
                                    className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium rounded-lg text-sm transition-all text-center"
                                >
                                    ยกเลิก
                                </button>
                                <button
                                    type="button"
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