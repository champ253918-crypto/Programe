"use client";
import Link from "next/link";
import Image from "next/image"
import { Disclosure } from "@headlessui/react";
import { Topmenu } from "@/app/data/topmenu"
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Dropdownmenu } from "@/app/data/dropdownmenu";

interface user {
  data: {
    fullname: string | undefined
    email: string | undefined
  }
}

interface profiletype {
  data: {
    nameimage: string | undefined
  }
}

export const Navbar = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [opendropdown, setopendropdown] = useState<boolean>(false);
  const [users, setuser] = useState<user>();
  const [profile, setprofile] = useState<profiletype>();
  const menuRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const hide = () => setOpenIndex(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openIndex !== null) {
        hide();
        toggleRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target as Node)
      ) {
        hide();
      }
    };

    if (openIndex !== null) {
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [openIndex]);

  const handleToggle = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setOpenIndex(openIndex === index ? null : index);
  };

  // get profile
  useEffect(() => {
    const profilelogin = async () => {
      await axios.get("/api/profile")
        .catch((err) => {
          if (err instanceof ErrorEvent) {
            console.log(err.message);
          }
          return null
        })
        .then((data) => {
          setuser(data?.data)
        })
    }
    profilelogin();

    const getimage = async () => {
      await axios.get("/api/profile/account")
        .catch((err) => {
          if (err instanceof ErrorEvent) {
            console.log(err.message);
          }
          return null
        })
        .then((data) => {
          setprofile(data?.data)
        })
    }
    getimage();
  }, [])
  const Logout = async () => {
    try {
      const logout = await fetch("/api/logout", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET"
      })
      if (logout.ok) {
        alert("ออกจากระบบสำเร็จ");
        window.location.href = "/";
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.log(err.message);
      }
    }

  }
  return (
    <div className="w-full">
      <nav className="container relative flex flex-wrap items-center justify-between p-8 mx-auto lg:justify-between xl:px-1">
        {/* Logo  */}
        <Link href="/">
          <span className="flex items-center space-x-2 text-2xl font-medium text-indigo-500 dark:text-gray-100">
            <span>
            </span>
            <span className="text-md text-xl">
              Dev-space
            </span>
          </span>
        </Link>

        {/* get started  */}
        <div className="gap-3 nav__item mr-2 lg:flex ml-auto lg:ml-0 lg:order-2">
          <div className="hidden mr-3 lg:flex nav__item">
            {users ? (
              <div className="relative top-0 right-0 left-0">
                <button
                  onClick={() => setopendropdown(!opendropdown)}
                  className="px-3.5 py-2 text-slate-900 text-sm font-semibold rounded-md flex items-center gap-2 cursor-pointer bg-white border border-slate-300 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:border-neutral-700">
                  <img
                    src={"https://pub-fc22673f271c424cb68d36771116df24.r2.dev/" + profile?.data.nameimage}
                    alt="profile"
                    width={44}
                    height={44}
                  />
                  {users.data.fullname}
                </button>
                {opendropdown && (
                  <div className="absolute text-center">
                    <ul className="top-0 left-0 right-0 mt-2 p-2 min-w-48 w-full text-slate-800 text-sm font-medium bg-white border border-slate-300 rounded-md shadow-lg z-20 overflow-hidden dark:text-slate-400 dark:bg-neutral-800 dark:border-neutral-700"
                    >
                      {Dropdownmenu.map((item) => {
                        return (
                          <li className="list-none px-2 py-1" key={item.id}>
                            <Link
                              href={item.link}
                              className="dropdown-item w-full p-2 text-white flex rounded-md cursor-pointer transition-colors hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-slate-50 dark:hover:bg-neutral-700">
                              {item.lebel}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )
              : (
                <div>
                  <Link href="signup" className="px-6 py-2 text-white rounded-md md:ml-5">
                    สมัครสมาชิก
                  </Link>
                  <Link href="signin" className="px-6 py-2 text-white rounded-md md:ml-5">
                    เข้าสู่ระบบ
                  </Link>
                </div>
              )}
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
                  {Topmenu.map((item, index) => {
                    const hasChildren = item.children && item.children.length > 0;
                    const isOpen = openIndex === index;

                    return (
                      <div key={index} className="relative">
                        {hasChildren ? (
                          // กรณีมีเมนูย่อย -> ใช้ปุ่มกดเปิด/ปิด Dropdown
                          <>
                            <button
                              onClick={(e) => handleToggle(e, index)}
                              type="button"
                              aria-expanded={isOpen}
                              className="inline-flex items-center justify-center text-white shadow-xs font-medium rounded-base text-sm px-4 py-2"
                            >
                              {item.label}
                            </button>

                            {isOpen && (
                              // เปลี่ยนจาก relative เป็น absolute เพื่อให้ dropdown ลอยอยู่ใต้ปุ่มถูกต้อง
                              <div className="absolute left-0 top-full mt-2 w-48 bg-gray-800 rounded-md z-50 flex flex-col py-1 shadow-lg">
                                {item.children.map((subItem, subIndex) => (
                                  <Link
                                    href={subItem.link}
                                    key={subIndex}
                                    onClick={hide}
                                    className="block px-4 py-2 text-sm text-white hover:bg-gray-700 transition-colors"
                                  >
                                    <p className="pl-4">{subItem.label}</p>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </>
                        ) : (
                          // กรณีไม่มีเมนูย่อย -> เป็นลิงก์ปกติทำงานได้ทันที (เช่น หน้าแรก)
                          <Link
                            href={item.link || "#"}
                            className="inline-flex items-center justify-center text-white shadow-xs font-medium rounded-base text-sm px-4 py-2 hover:text-indigo-400 transition-colors"
                          >
                            {item.label}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                  {/* mobile */}
                  <div className="pt-2">
                    {users ?
                      <div className="relative top-0 right-0 left-0">
                        <button
                          onClick={() => setopendropdown(!opendropdown)}
                          className="px-3.5 py-2 text-slate-900 text-sm font-semibold rounded-md flex items-center gap-2 cursor-pointer bg-white border border-slate-300 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:border-neutral-700">
                          <img
                            src={"https://pub-fc22673f271c424cb68d36771116df24.r2.dev/" + profile?.data.nameimage}
                            alt="profile"
                            width={44}
                            height={44}
                          />
                          {users.data.fullname}
                        </button>
                        {opendropdown && (
                          <div>
                            <ul className="top-0 left-0 right-0 mt-2 p-2 min-w-48 w-full text-white text-sm font-medium bg-white border border-slate-300 rounded-md shadow-lg z-20 overflow-hidden dark:text-slate-400 dark:bg-neutral-800 dark:border-neutral-700">
                              {Dropdownmenu.map((item) => {
                                const logoutmenu = item.link === "/logout";
                                return (
                                  <div key={item.id}>
                                    {logoutmenu ? (
                                      <button
                                        onClick={Logout}
                                        className="items-center justify-center text-white shadow-xs font-medium rounded-base text-sm px-4 py-2 hover:text-indigo-400 transition-colors"
                                      >
                                        Logout
                                      </button>
                                    ) : (
                                      <li
                                        key={item.id}
                                        className="items-center justify-center text-white shadow-xs font-medium rounded-base text-sm px-4 py-2 hover:text-indigo-400 transition-colors">
                                        <Link href={item.link}>
                                          {item.lebel}
                                        </Link>
                                      </li>
                                    )}

                                  </div>
                                )
                              })}
                            </ul>
                          </div>

                        )}
                      </div>
                      :
                      (
                        <div>
                          <Link href="signup" className="text-left block text-white rounded-md lg:ml-5 ">
                            สมัครสมาชิก
                          </Link>
                          <Link href="signup" className="text-left block text-white rounded-md lg:ml-5">
                            เข้าสู่ระบบ
                          </Link>
                        </div>
                      )
                    }

                  </div>
                </>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>

        {/* menu desktop */}
        <div className="hidden text-center lg:flex lg:items-center">
          <ul className="items-center justify-end flex-1 pt-6 list-none lg:pt-0 lg:flex">
            {Topmenu.map((menu, index) => {
              const hasChildren = menu.children && menu.children.length > 0;
              const isOpen = openIndex === index;

              return (
                <li className="" key={index}>
                  {hasChildren ? (
                    // กรณีมีเมนูย่อย -> ใช้ปุ่มเปิด/ปิด Dropdown
                    <div className="relative">
                      <button
                        ref={isOpen ? toggleRef : null}
                        onClick={(e) => handleToggle(e, index)}
                        type="button"
                        id="dropdown-toggle"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        aria-controls="dropdown-menu"
                        className="inline-block px-4 py-2 text-lg font-normal text-gray-800 no-underline rounded-md dark:text-gray-200 hover:text-indigo-500 focus:text-indigo-500 focus:bg-indigo-100 focus:outline-none dark:focus:bg-gray-800"
                      >
                        {menu.label}
                      </button>
                      <ul
                        ref={isOpen ? menuRef : null}
                        id="dropdown-menu"
                        aria-labelledby="dropdown-toggle"
                        className={`${isOpen ? "block" : "hidden"} 
              absolute right-0 mt-2 p-2 w-auto min-w-48 bg-white dark:bg-gray-900 shadow-lg text-sm font-medium rounded-md z-20 overflow-hidden`}
                      >
                        {menu.children.map((item) => (
                          <li key={item.label}>
                            <a
                              href={item.link}
                              onClick={hide}
                              className="dropdown-item p-2 flex rounded-md cursor-pointer transition-colors text-gray-800 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-gray-200 dark:hover:text-slate-50 dark:hover:bg-neutral-700"
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    // กรณีไม่มีเมนูย่อย (เช่น หน้าแรก) -> ทำงานเป็นลิงก์ปกติทันที
                    <a
                      href={menu.link}
                      className="inline-block px-4 py-2 text-lg font-normal text-gray-800 no-underline rounded-md dark:text-gray-200 hover:text-indigo-500 focus:text-indigo-500 focus:bg-indigo-100 focus:outline-none dark:focus:bg-gray-800"
                    >
                      {menu.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

      </nav>
    </div>
  );
}

