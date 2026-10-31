import Link from "next/link";

export default function Contentandpost() {
    return (
        <div className="lg:pl-[264px]">
            <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
                {/* ส่วนหัวของหน้าเพจ */}
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl text-white font-bold tracking-tight">Dashboard</h1>
                    <p className="text-white  text-sm md:text-base mt-1">
                        ยินดีต้อนรับกลับมา!นี่คือรายละเอียดโพสในระบบของคุณ
                    </p>
                </div>
                <div className="flex justify-between text-white px-2 py-2">
                    <div>
                        รายการโพสในระบบ
                    </div>
                    <div>
                        <button
                            className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow"
                        >
                            <Link href="post/create">สร้างโพสใหม่</Link>
                        </button>
                    </div>
                </div>
                {/* การ์ดหรือเนื้อหาตัวอย่าง (Grid Layout) ตัวอย่างดราฟไว้ก่อน*/}
                <div className="relative overflow-x-auto shadow-xs rounded-base border border-white">
                    <table className="w-full text-sm text-left text-white rtl:text-right text-body">
                        <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    NO.
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    หัวข้อ
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    รายละเอียดโพส
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Price
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Stock
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-neutral-primary border-b border-default">
                                <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                    Apple MacBook Pro 17"
                                </th>
                                <td className="px-6 py-4">
                                    Silver
                                </td>
                                <td className="px-6 py-4">
                                    Laptop
                                </td>
                                <td className="px-6 py-4">
                                    $2999
                                </td>
                                <td className="px-6 py-4">
                                    231
                                </td>
                            </tr>
                            <tr className="bg-neutral-primary border-b border-default">
                                <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                    Microsoft Surface Pro
                                </th>
                                <td className="px-6 py-4">
                                    White
                                </td>
                                <td className="px-6 py-4">
                                    Laptop PC
                                </td>
                                <td className="px-6 py-4">
                                    $1999
                                </td>
                                <td className="px-6 py-4">
                                    423
                                </td>
                            </tr>
                            <tr className="bg-neutral-primary">
                                <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                    Magic Mouse 2
                                </th>
                                <td className="px-6 py-4">
                                    Black
                                </td>
                                <td className="px-6 py-4">
                                    Accessories
                                </td>
                                <td className="px-6 py-4">
                                    $99
                                </td>
                                <td className="px-6 py-4">
                                    121
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    )
}