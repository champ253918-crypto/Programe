import React, { Suspense, useState } from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";

interface typeofdatepicker {
    name: string
    value: string
    onchange: any
    classname: string
}
export default function Datepicker({ name, value, onchange, classname }: typeofdatepicker) {
    return (
        <>
        <Suspense fallback>
            <DatePicker
                onChange={onchange}
                value={value}
                name={name}
                className={classname}
                form="MMMM Do YYYY"
            />
        </Suspense>
        </>
    )
}