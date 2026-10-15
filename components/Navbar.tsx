"use client";
import Link from "next/link";
import ThemeChanger from "./DarkSwitch";
import Image from "next/image"
import { Disclosure } from "@headlessui/react";
import { Topmenu } from "@/app/data/topmenu"
import { useState, useEffect, useRef } from "react";
export const Navbar = () => {
  const [dropdownmenu, setdropdownmenu] = useState<boolean>(false);
  const menuRef: any = useRef(null);
  const toggleRef: any = useRef(null);

  const show = () => setdropdownmenu(true);
  const hide = () => setdropdownmenu(false);

  useEffect(() => {
    const handleKeyDown = (e: string | any) => {
      if (e.key === "Escape" && dropdownmenu) {
        hide();
        // Return focus to toggle button for WCAG compliance
        toggleRef.current?.focus();
      }
    };

    const handleClickOutside = (e: string | any) => {
      // Logic: If click is NOT on menu and NOT on toggle button, hide menu
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !toggleRef.current.contains(e.target)
      ) {
        hide();
      }
    };

    if (dropdownmenu) {
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [dropdownmenu]);

  const handleToggle = (e: string | any) => {
    e.stopPropagation();
    dropdownmenu ? hide() : show();
  };


  return (
    <div className="w-full">
      <nav className="container relative flex flex-wrap items-center justify-between p-8 mx-auto lg:justify-between xl:px-1">
        {/* Logo  */}
        <Link href="/">
          <span className="flex items-center space-x-2 text-2xl font-medium text-indigo-500 dark:text-gray-100">
            <span>
              <Image
                src="/img/logo.svg"
                width="32"
                alt="N"
                height="32"
                className="w-8"
              />
            </span>
            <span>Nextly</span>
          </span>
        </Link>

        {/* get started  */}
        <div className="gap-3 nav__item mr-2 lg:flex ml-auto lg:ml-0 lg:order-2">
          <ThemeChanger />
          <div className="hidden mr-3 lg:flex nav__item">
            <Link href="/" className="px-6 py-2 text-white rounded-md md:ml-5">
              สมัครสมาชิก
            </Link>
            <Link href="/" className="px-6 py-2 text-white rounded-md md:ml-5">
              เข้าสู่ระบบ
            </Link>
          </div>
        </div>

        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button
                aria-label="Toggle Menu"
                className="px-2 py-1 text-gray-500 rounded-md lg:hidden hover:text-indigo-500 focus:text-indigo-500 focus:bg-indigo-100 focus:outline-none dark:text-gray-300 dark:focus:bg-trueGray-700">
                <svg
                  className="w-6 h-6 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24">
                  {open && (
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                    />
                  )}
                  {!open && (
                    <path
                      fillRule="evenodd"
                      d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                    />
                  )}
                </svg>
              </Disclosure.Button>

              <Disclosure.Panel className="w-full my-5 lg:hidden">
                <>
                  {Topmenu.map((item, index) => (
                    <div key={index} className="relative">
                      <button
                        onClick={() => setdropdownmenu(!dropdownmenu)}
                        className="inline-flex items-center justify-center text-white shadow-xs font-medium rounded-base text-sm"
                      >
                        {item.label}
                      </button>

                      {dropdownmenu && (
                        /* 1. กำหนดให้เมนูลอยอยู่ใต้ปุ่มด้วย absolute left-0 top-full และเปลี่ยนเป็น flex-col */
                        <div className="relative left-0 top-full mt-2 w-48 rounded-md z-50 flex flex-col py-1">
                          {item.children?.map((items, indexs) => {
                            return (
                              <Link
                                href={items.link}
                                /* 2. กำหนดให้ Link แสดงแบบ block หรือ flex เรียงต่อกันลงมาด้านล่าง */
                                className="block px-4 py-2 text-sm text-white hover:bg-gray-100 transition-colors"
                                key={indexs}
                              >
                                <p className="pl-4">{items.label}</p>
                              </Link>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="pt-2">
                    <Link href="/" className="text-left block text-white rounded-md lg:ml-5 ">
                      สมัครสมาชิก
                    </Link>
                    <Link href="/" className="text-left block text-white rounded-md lg:ml-5">
                      เข้าสู่ระบบ
                    </Link>

                  </div>
                </>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>

        {/* menu desktop */}
        <div className="hidden text-center lg:flex lg:items-center">
          <ul className="items-center justify-end flex-1 pt-6 list-none lg:pt-0 lg:flex">
            {Topmenu.map((menu, index) => (
              <li className="" key={index}>
                <div className="relative">
                  <button
                    ref={toggleRef}
                    onClick={handleToggle}
                    type="button"
                    id="dropdown-toggle"
                    aria-haspopup="true"
                    aria-expanded={dropdownmenu}
                    aria-controls="dropdown-menu"
                    className="inline-block px-4 py-2 text-lg font-normal text-gray-800 no-underline rounded-md dark:text-gray-200 hover:text-indigo-500 focus:text-indigo-500 focus:bg-indigo-100 focus:outline-none dark:focus:bg-gray-800">
                    {menu.label}
                  </button>
                  <ul
                    ref={menuRef}
                    id="dropdown-menu"
                    aria-labelledby="dropdown-toggle"
                    className={`${dropdownmenu ? "block" : "hidden"} 
                    absolute right-0 mt-2 p-2 w-auto min-w-48 text-white text-sm font-medium rounded-md z-20 overflow-hidden`}
                  >
                    {menu.children?.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.link}
                          onClick={hide}
                          className="dropdown-item p-2 flex rounded-md cursor-pointer transition-colors hover:text-slate-900 hover:bg-slate-100  focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-slate-50 dark:hover:bg-neutral-700"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </nav>
    </div>
  );
}

