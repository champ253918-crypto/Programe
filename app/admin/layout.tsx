import React from "react";

export default function Layoutadmin({ children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            
            {children}
        </div>
    )
}