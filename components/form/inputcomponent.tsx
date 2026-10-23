import React from "react"

interface typeofinput {
    type: "text" | "password" | "email" | "file"
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    value: string | undefined
    name: string
}
export const Inputcomponent = ({
    type, onChange, value, name
}: typeofinput) => {
    return (
        <div>
            <input
                type={type}
                name={name}
                onChange={onChange}
                value={value}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
        </div>
    )
}