"use client"
import { Inputcomponent } from "@/components/form/inputcomponent"
import { HtmlHTMLAttributes, useEffect, useState } from "react"
import { Pen } from "lucide-react"
import { Dateofbirth } from "@/components/datepicker/datepicker"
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
    const [fullnamebtn, setfullnamebtn] = useState<boolean>(false)
    const [emailbtn, setemailbtn] = useState<boolean>(false)
    const [nameimagbtn, setnameimage] = useState<boolean>(false)

    const handleevent = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const { name, value } = event.target;
        setform(prev => {
            return {
                ...prev,
                [name]: value
            };

        });
    }

    const updatedata = async () => {
        try {
            const updatefielddb = await fetch("/api/profile/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    fullname: formstate.fullname,
                    email: formstate.email,
                    nameimage: formstate.nameimage
                })
            })
            if (updatefielddb.ok) {
                const data = await updatefielddb.json();
                console.log(data)
            }
        } catch (err) {
            if (err instanceof Error) {
                console.log(err.message);
            } else {
                console.log(err);
            }
        }

    }
    const cancle = () => {

    }
    // GET PROFILE API
    useEffect(() => {
        const getprofile = async () => {
            const response = await fetch("/api/profile/account")
            if (response.ok) {
                const data = await response.json();
                setform(data?.data)
            }
        }
        getprofile();

    }, [])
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
                                            readonly={false}
                                        />
                                    ) : (
                                        <div>
                                            {formstate.fullname}
                                        </div>
                                    )}
                                {fullnamebtn && (
                                    <div className="flex justify-end py-2">
                                        <div className="px-2">
                                            <button
                                                type="button"
                                                onClick={updatedata}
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
                            {/* email */}
                            <div>
                                <label className="text-gray-700" htmlFor="username">Email address</label>
                                <button type="button" onClick={() => setemailbtn(!emailbtn)}
                                >
                                    <Pen size={20} />
                                </button>
                                {emailbtn ?
                                    (
                                        <Inputcomponent
                                            type="text"
                                            name="email"
                                            value={formstate.email}
                                            onChange={handleevent}
                                            readonly={false}
                                        />
                                    ) : (
                                        <div>
                                            {formstate.email}
                                        </div>
                                    )}
                                {emailbtn && (
                                    <div className="flex justify-end py-2">
                                        <div className="px-2">
                                            <button
                                                type="button"
                                                onClick={updatedata}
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
                                <label className="text-gray-700" htmlFor="password">วันเดือนปีเกิด</label>
                                {/* รอแก้พรุ่งนี้ */}
                                <Dateofbirth
                                    name="dateofbirth"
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
                            {/* ใส่เป็นอัพเดท วันเวลาเอา */}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}