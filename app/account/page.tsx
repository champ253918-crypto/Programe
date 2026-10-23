"use client"
import { Inputcomponent } from "@/components/form/inputcomponent"
import { HtmlHTMLAttributes, useEffect, useState } from "react"
import { Pen } from "lucide-react"
interface formtype {
    fullname: string
    email: string
    nameimage: string
}

export default function Account() {
    const [formstate, setform] = useState<formtype>({
        fullname: "",
        email: "",
        nameimage: "",
    })
    useEffect(() => {
        const getprofile = async () => {
            const response = await fetch("/api/profile/account", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            })
            if(response.ok){
                const data = await response.json();
                console.log(data)
            }
        }
        getprofile();

    }, [])
    const [fullnamebtn, setfullnamebtn] = useState<boolean>(false)
    const [dateofbirth, setdateofbirth] = useState("");

    const handleevent = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const { name, value } = event.target;
        setform(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const save = () => {

    }
    const cancle = () => {

    }

    return (
        <div className="px-4 py-4">
            <h4 className="text-white">
                Information
            </h4>

            <div className="mt-4">
                <div className="p-6 bg-white rounded-md shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700 capitalize">
                        ข้อมูลบัญชีผู้ใช้งาน
                    </h2>

                    <form>
                        <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
                            {/* ตัวอย่างฟอร์มสำหรับแบบ component จัดการทีละฟิล */}
                            <div>
                                <label className="text-gray-700" htmlFor="username">ชื่อ-นามสกุล</label>
                                <button type="button" onClick={() => setfullnamebtn(!fullnamebtn)}
                                >
                                    <Pen size={20} />
                                </button>
                                {fullnamebtn ?
                                    (
                                        <Inputcomponent
                                            type="text"
                                            name="fullname"
                                            value={formstate.fullname}
                                            onChange={handleevent}
                                            readonly={true}
                                        />
                                    ) : (
                                        <Inputcomponent
                                            type="text"
                                            name="fullname"
                                            value={formstate.fullname}
                                            onChange={handleevent}
                                            readonly={false}
                                        />
                                    )}
                                {formstate.fullname && (
                                    <div className="flex justify-end py-2">
                                        <div className="px-2">
                                            <button
                                                type="button"
                                                onClick={save}
                                                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-2xl group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                                                <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                                                    บันทึก
                                                </span>
                                            </button>
                                        </div>
                                        <div>
                                            <button
                                                type="button"
                                                onClick={cancle}
                                                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-2xl group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                                                <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                                                    cancel
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="text-gray-700" htmlFor="emailAddress">ที่อยู่อีเมลล์</label>
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    type="email"
                                />
                            </div>

                            <div>
                                <label className="text-gray-700" htmlFor="password">Password</label>
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    type="password"
                                />
                            </div>

                            <div>
                                <label className="text-gray-700" htmlFor="passwordConfirmation">Password Confirmation</label>
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    type="password"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end mt-4">
                            <button
                                className="px-4 py-2 text-gray-200 bg-gray-800 rounded-md hover:bg-gray-700 focus:outline-none focus:bg-gray-700"
                            >
                                บันทึก
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}