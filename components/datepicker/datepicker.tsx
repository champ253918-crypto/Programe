"use client";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useEffect, useState } from "react";
import { Suspense } from 'react'
interface dateofbirthtype {
    name: string
    onchange?: string
}
export function Dateofbirth({ name, onchange }: dateofbirthtype) {
    const [selected, setSelected] = useState<Date>();
    return (
        <div>
            {/* ยังไม่ได้แก้ไข */}
            <Suspense fallback={<div>กำลังโหลดเวลา...</div>}>
                <DayPicker
                    mode="single"
                    selected={selected}
                    onSelect={setSelected}
                    footer={
                        selected ? `Selected: ${selected.toLocaleDateString()}` : "Pick a day."
                    }
                />
            </Suspense>
        </div>
    );
}