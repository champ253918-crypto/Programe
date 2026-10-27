"use client"
import { useState } from "react"
export default function Sidebar() {
    const [openmenu, setopenmenu] = useState<boolean>(false)
    return (
        <nav
            className="relative transition-all"
        >
            <button
                onClick={() => setopenmenu(!openmenu)}
                type="button" className="inline-block px-4 md:hidden transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="#fdf7f7">
                    <path d="M 3 7 A 1.0001 1.0001 0 1 0 3 9 L 27 9 A 1.0001 1.0001 0 1 0 27 7 L 3 7 z M 3 14 A 1.0001 1.0001 0 1 0 3 16 L 27 16 A 1.0001 1.0001 0 1 0 27 14 L 3 14 z M 3 21 A 1.0001 1.0001 0 1 0 3 23 L 27 23 A 1.0001 1.0001 0 1 0 27 21 L 3 21 z"></path>
                </svg>
            </button>
            <ul className="md:flex hidden items-center gap-10 text-white">
                <li><a className="hover:text-gray-500/80 transition" href="#">Home</a></li>
                <li><a className="hover:text-gray-500/80 transition" href="#">Services</a></li>
                <li><a className="hover:text-gray-500/80 transition" href="#">Portfolio</a></li>
                <li><a className="hover:text-gray-500/80 transition" href="#">Pricing</a></li>
            </ul>

            {openmenu && (
                <div className="absolute top-[40px] left-0 w-full p-6 md:hidden bg-white">
                    <ul className="flex flex-col space-y-4 text-lg">
                        <li><a href="#" className="text-sm">Home</a></li>
                        <li><a href="#" className="text-sm">Services</a></li>
                        <li><a href="#" className="text-sm">Portfolio</a></li>
                        <li><a href="#" className="text-sm">Pricing</a></li>
                    </ul>
                </div>
            )}
        </nav>
    )
}