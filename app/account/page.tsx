"use client"
import { Inputcomponent } from "@/components/form/inputcomponent"
import { HtmlHTMLAttributes, useState } from "react"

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
    const [dateofbirth, setdateofbirth] = useState("");
    const handleevent = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setform(prev => ({
            ...prev,
            [name]: value
        }));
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
                            <div>
                                <label className="text-gray-700" htmlFor="username">ชื่อ-นามสกุล</label>
                                <Inputcomponent
                                    type="text"
                                    name="fullname"
                                    value={formstate.fullname}
                                    onChange={handleevent}
                                />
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