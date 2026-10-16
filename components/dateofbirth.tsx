import React, { useState, useEffect, useRef, useId } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, parse, isValid } from 'date-fns';
import 'react-day-picker/dist/style.css';

// 1. กำหนด Interface สำหรับ Props ที่จะรับเข้ามา
interface DateofbirthProps {
    value?: string;
    onChange?: (value: string) => void;
}

export const Dateofbirth = ({ value = "", onChange }: DateofbirthProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const dialogId = useId();
    const headerId = useId();

    const [isMounted, setIsMounted] = useState(false);
    const [month, setMonth] = useState<Date | undefined>(undefined);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    
    // ใช้ค่า value จาก prop เป็นหลัก (ถ้ามี) หรือใช้ state ภายใน
    const [inputValue, setInputValue] = useState(value);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    // ซิงค์ค่า value จากภายนอกเข้ามาในกรณีที่ฟอร์มมีการ reset หรือเปลี่ยนค่า
    useEffect(() => {
        setInputValue(value);
        if (value) {
            const parsed = parse(value, "MM/dd/yyyy", new Date());
            if (isValid(parsed)) {
                setSelectedDate(parsed);
                setMonth(parsed);
            }
        }
    }, [value]);

    // ป้องกัน Hydration Error
    useEffect(() => {
        setIsMounted(true);
        const today = new Date();
        setMonth(today);
    }, []);

    // ควบคุมการเปิด-ปิด Dialog และ Scroll ของหน้าเว็บ
    useEffect(() => {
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
    }, [isDialogOpen]);

    const calendarLabel = `Calendar, ${month ? format(month, "MMMM yyyy") : ""}`;

    const handleDayPickerSelect = (date: Date | undefined) => {
        if (!date) {
            setInputValue("");
            setSelectedDate(undefined);
            onChange?.(""); // แจ้งค่าว่างกลับไปที่ฟอร์ม
        } else {
            setSelectedDate(date);
            const formatted = format(date, "MM/dd/yyyy");
            setInputValue(formatted);
            setMonth(date);
            onChange?.(formatted); // แจ้งค่าที่เลือกกลับไปที่ฟอร์ม
        }
        setIsDialogOpen(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setInputValue(val); 
        onChange?.(val); // ส่งค่าพิมพ์กลับไปที่ฟอร์มแบบ Real-time

        const today = new Date();
        const parsedDate = parse(val, "MM/dd/yyyy", today);

        if (isValid(parsedDate)) {
            setSelectedDate(parsedDate);
            setMonth(parsedDate);
        } else {
            setSelectedDate(undefined);
        }
    };

    return (
        <div className="relative">
            <input
                id={dialogId}
                type="text"
                value={inputValue}
                // เอา name ออกจากตรงนี้ เพราะเราจะคุมผ่าน Controller แทน
                onChange={handleInputChange}
                onClick={() => setIsDialogOpen(true)}
                placeholder="MM/DD/YYYY"
                disabled={!isMounted}
                className="w-full border mt-1 bg-indigo-500/5 mb-2 border-gray-500/10 outline-none rounded py-2.5 px-3"
            />

            {/* กล่อง Dialog สำหรับแสดงปฏิทิน */}
            <div className=''>
                <dialog
                    ref={dialogRef}
                    aria-labelledby={headerId}
                    onClose={() => setIsDialogOpen(false)}
                    className="p-6 rounded-2xl shadow-2xl border border-gray-200 backdrop:bg-black/50 backdrop:backdrop-blur-sm open:flex open:flex-col open:items-center open:justify-center m-auto"
                >
                    <div className="flex flex-col items-center">
                        <h2 id={headerId} className="sr-only">
                            {calendarLabel}
                        </h2>
                        <DayPicker
                            mode="single"
                            month={month}
                            onMonthChange={setMonth}
                            selected={selectedDate}
                            onSelect={handleDayPickerSelect}
                        />
                        <button
                            type="button"
                            onClick={() => setIsDialogOpen(false)}
                            className="mt-4 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 w-full"
                        >
                            ปิด
                        </button>
                    </div>
                </dialog>
            </div>
        </div>
    );
};