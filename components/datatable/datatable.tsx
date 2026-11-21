"use client"
import React, { Suspense, useMemo, useState } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
} from '@tanstack/react-table';

export default function Datatable() {
    const [data] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', age: 28, city: 'New York' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 32, city: 'London' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 45, city: 'Paris' },
        { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 29, city: 'Tokyo' }
    ]);

    const columns = useMemo(() => [
        {
            accessorKey: 'id',
            header: 'ID',
        },
        {
            accessorKey: 'name',
            header: 'Name',
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'age',
            header: 'Age',
        },
        {
            accessorKey: 'city',
            header: 'City',
        },
    ], []);

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });
    return (
        <div className="px-4 py-4 md:ml-45 flex flex-col gap-4">
            {/* ส่วนหัว / ปุ่มสร้างข้อมูล */}
            <div className="flex justify-start sm:justify-end">
                <button
                    className="w-full sm:w-auto justify-center px-3.5 py-2 text-slate-900 text-sm font-semibold rounded-md flex items-center gap-2 cursor-pointer bg-white border border-slate-300 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:border-neutral-700"
                    type="button"
                >
                    สร้างเนื้อหาคลาส
                </button>
            </div>

            {/* ตารางข้อมูล (เลื่อนซ้าย-ขวาได้บนจอเล็ก) */}
            <div className="w-full relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                <table className="w-full text-sm text-left rtl:text-right text-body whitespace-nowrap">
                    <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id} className="px-4 py-3 md:px-6 font-medium">
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id} className='text-xl'>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}

                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map((row) => (
                            <tr key={row.id} className="bg-neutral-primary border-b border-default">
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id} className='text-xl'>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}