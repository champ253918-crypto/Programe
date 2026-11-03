import Link from "next/link";
import { Accountmenu } from "../data/accountsignmenu";

export default function Account() {
    return (
        <div>
            {Accountmenu.map((item, index) => (
                <ul key={index}>
                    <li className="px-1 py-1">
                        <Link
                            href={item.link}
                        >
                            {item.label}
                        </Link>
                    </li>
                    {/* children menu เขียนไว้ก่อน */}
                    {item.children?.map((items, index) => (
                        <li
                            key={index}
                            className="px-4 py-2">
                            <Link
                                href={items.link}
                            >
                                {items.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            ))}
        </div>
    )
}