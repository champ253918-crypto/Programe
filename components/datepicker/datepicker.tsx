"use client";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { format, isValid, parse } from "date-fns";
import { useId, useEffect, useRef, useState } from "react";
import { Suspense } from 'react'
interface dateofbirthtype {
    name: string
    onchange?: string
    value: string
}
export function Dateofbirth({ name, onchange,value }: dateofbirthtype) {
    const [month, setMonth] = useState<Date>();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    // dialog
    const dialogRef = useRef<HTMLDialogElement>(null);
    const dialogId = useId();
    const headerId = useId();
    const [inputValue, setInputValue] = useState("");

    const [isDialogOpen, setIsDialogOpen] = useState(false);

    // Function to toggle the dialog visibility
    const toggleDialog = (event: any) => {

        setIsDialogOpen(!isDialogOpen);
    };

    const [safeMonth, setSafeMonth] = useState<Date>(() => {
        return (month instanceof Date && !isNaN(month.getTime())) ? month : new Date(0);
    });
    const calendarLabel = `Calendar, ${format(safeMonth, "MMMM yyyy")}`;

    // Hook to handle the body scroll behavior and focus trapping
    useEffect(() => {

        if (month instanceof Date && !isNaN(month.getTime())) {
            setSafeMonth(month);
        } else {
            setSafeMonth(new Date()); // ปลอดภัยเพราะทำงานบน Client ฝั่งเบราว์เซอร์
        }

        const handleBodyScroll = (isOpen: boolean) => {
            document.body.style.overflow = isOpen ? "hidden" : "";
        };
        if (!dialogRef.current) return;
        if (isDialogOpen) {
            handleBodyScroll(true);
            dialogRef.current.showModal();
        } else {
            handleBodyScroll(false);
            dialogRef.current.close();
        }
        return () => {
            handleBodyScroll(false);
        };
    }, [isDialogOpen, month]);

    const handleDayPickerSelect = (date: Date | undefined) => {
        if (!date) {
            setInputValue("");
            setSelectedDate(undefined);
        } else {
            setSelectedDate(date);
            setInputValue(format(date, "MM/dd/yyyy"));
        }
        dialogRef.current?.close();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value); // Keep the input value in sync

        const parsedDate = parse(e.target.value, "MM/dd/yyyy", new Date());

        if (isValid(parsedDate)) {
            setSelectedDate(parsedDate);
            setMonth(parsedDate);
        } else {
            setSelectedDate(undefined);
        }
    };
    // รอเขียนฟังชั่น
    const savedata = async(fieldName:string , value:string) => {
        try {
            const updatefielddb = await fetch("/api/profile/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ field:fieldName, value:value})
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
    const cleardata = () => {
        setInputValue("");
        setSelectedDate(undefined);
    }
    return (
        <div>
            {/* ยังไม่ได้แก้ไข */}
            <Suspense fallback={<div>กำลังโหลดเวลา...</div>}>
                <div className="flex">
                    <input
                        id="date-input"
                        type="text"
                        value={inputValue || value.toString()}
                        name="dateofbirth"
                        placeholder="กรุณาเลือกวันเดือนปีเกิด"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        onChange={handleInputChange}
                    />{" "}
                    <button
                        style={{ fontSize: "inherit" }}
                        type="button"
                        onClick={toggleDialog}
                        aria-controls={dialogId}
                        aria-haspopup="dialog"
                        aria-expanded={isDialogOpen}
                        aria-label="Open calendar to choose booking date"
                    >
                        📆
                    </button>
                    <dialog
                        role="dialog"
                        ref={dialogRef}
                        id={dialogId}
                        aria-modal
                        aria-labelledby={headerId}
                        onClose={() => setIsDialogOpen(false)}
                    >

                        <h2 id={headerId}>Choose a date</h2>
                        <DayPicker
                            month={month}
                            onMonthChange={setMonth}
                            autoFocus
                            role="application"
                            aria-label={calendarLabel}
                            mode="single"
                            selected={selectedDate}
                            onSelect={handleDayPickerSelect}
                        />
                    </dialog>

                </div>
                {selectedDate &&
                    (
                        <div className="flex justify-end py-2">
                            <div className="px-2">
                                <button
                                    type="button"
                                    onClick={()=>savedata("dateofbirth",selectedDate.toISOString())}
                                    className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-2xl group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                                    <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                                        บันทึก
                                    </span>
                                </button>
                            </div>
                            <div>
                                <button
                                    type="button"
                                    onClick={cleardata}
                                    className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-2xl group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                                    <span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
                                        cancel
                                    </span>
                                </button>
                            </div>
                        </div>
                    )}
            </Suspense>
        </div>
    );
}