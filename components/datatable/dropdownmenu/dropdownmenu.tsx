import Link from "next/link"

export default function Dropdownmenu() {
    const menuitem = [
        { label: "สร้างเนื้อหาหลัก", link: "/classandlesson/createlessonlearn" },
        { label: "สร้างเนื้อหาย่อย", link: "/classandlesson/createsecondary" },
        { label: "เชื่อมโยงเนื้อหาหลักและเนื้อหาย่อย", link: "#" },
    ]
    return (
        <ul className="w-full bg-white border border-gray-300 rounded shadow-md mt-1 py-2">
            {menuitem.map((item, index) => (
                <li key={index} className="px-4 py-2 hover:bg-indigo-500 hover:text-white cursor-pointer">
                    <Link href={item.link}>
                        {item.label}
                    </Link>
                </li>
            ))}
        </ul>
    )
}