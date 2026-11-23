"use client"
import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { toSlug } from '../toslug/toslug';
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    SortingState,
    PaginationState
} from '@tanstack/react-table';
import Link from 'next/link';
interface ProgrammingClass {
    id: number | string;
    title: string;
    catagory: string;
    status: string;
    created_at: string;
}

export default function Datatable() {
    const [data, setdata] = useState<ProgrammingClass[]>([]);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0, // เริ่มต้นที่หน้า 0 (หน้าแรก)
        pageSize: 10, // แสดง 10 แถวต่อหน้า
    });
    useEffect(() => {
        async function clouseprogramm() {
            try {
                const response = await fetch("/api/programming-classes", {
                    method: "GET",
                    headers: {
                        "content-type": "application-json"
                    }
                })
                if (response.ok) {
                    const data = await response.json();
                    setdata(data.data)

                }

            } catch (err) {
                if (err instanceof Error) {
                    console.log("Log Error:" + err.message)
                } else {
                    console.log("Log Error:" + err)
                }
            }
        }
        clouseprogramm();
    }, [])

    const columns = useMemo(() => [
        {
            accessorKey: 'id',
            header: 'ลำดับ',
        },
        {
            accessorKey: 'title',
            header: 'หัวข้อ',
        },
        {
            accessorKey: 'catagory',
            header: 'หมวดหมู่',
        },
        {
            accessorKey: 'status',
            header: 'สถานะ',
        },
        {
            accessorKey: 'created_at',
            header: 'สร้างเมื่อ',
        },
    ], []);

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            pagination,
        },
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),         // เปิดใช้งาน Client Sorting
    });



    return (
        <div className="md:ml-39 flex flex-col gap-4">
            <div id="tb-people" className="bg-neutral-100 px-2 py-4 md:px-1 md:py-4 dark:bg-neutral-950">
                <div className="mx-auto max-w-5xl rounded-xl bg-white shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-5">
                        <div className="min-w-0">
                            <h2 id="tb-people-title" className="text-base font-semibold text-neutral-950 dark:text-neutral-50">ตัวอย่างข้อมูล datatable</h2>
                            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">ตัวอย่างข้อมูลใน datatable</p>
                        </div>
                        <button type="button" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-3.5 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" x2="19" y1="8" y2="14" /><line x1="22" x2="16" y1="11" y2="11" /></svg>
                            <Link
                                href="/classandlesson/createlessonlearn"
                            >สร้างเนื้อหาบทเรียน</Link>
                        </button>
                    </div>
                    <div className="group/frame relative overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-950 data-more-left:[mask-image:linear-gradient(to_right,transparent,black_2rem)] data-more-right:[mask-image:linear-gradient(to_left,transparent,black_2rem)] data-more-left:data-more-right:[mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%-2rem),transparent)] dark:focus-visible:outline-zinc-50">
                        <table className="w-full text-sm text-left rtl:text-right text-body whitespace-nowrap">
                            <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <tr key={headerGroup.id}
                                        className="px-4 py-3 text-center  md:px-6 font-medium">
                                        {headerGroup.headers.map((header) => (
                                            <th key={header.id}
                                                onClick={header.column.getToggleSortingHandler()}
                                                className='text-xl'>
                                                {header.isPlaceholder
                                                    ? null
                                                    : flexRender(header.column.columnDef.header, header.getContext())}
                                                {{ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted() as string] ?? null}
                                            </th>
                                        ))}
                                    </tr>
                                ))}

                            </thead>
                            <tbody>
                                {table.getRowModel().rows.map((row) => (
                                    <tr key={row.id} className="bg-neutral-primary text-center border-b border-default">
                                        {row.getVisibleCells().map((cell) => (
                                            <td key={cell.id} className='text-xl'>
                                                <Link href={`/classandlesson/${encodeURIComponent(toSlug(cell.row.original.title))}`}>
                                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                </Link>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
                            {/* ข้อความแสดงหน้าปัจจุบัน */}
                            <span className="text-sm text-gray-600">
                                หน้า{" "}
                                <span className="font-semibold text-gray-900">
                                    {table.getState().pagination.pageIndex + 1}
                                </span>{" "}
                                จาก{" "}
                                <span className="font-semibold text-gray-900">
                                    {table.getPageCount()}
                                </span>
                            </span>

                            {/* กลุ่มปุ่มกด */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => table.previousPage()}
                                    disabled={!table.getCanPreviousPage()}
                                    className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
                                >
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                    </svg>
                                    ก่อนหน้า
                                </button>

                                <button
                                    onClick={() => table.nextPage()}
                                    disabled={!table.getCanNextPage()}
                                    className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
                                >
                                    ถัดไป
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-neutral-200 px-4 py-3 text-sm sm:px-5 dark:border-neutral-800">
                        <p className="text-neutral-600 dark:text-neutral-400">Showing <span className="font-medium text-neutral-950 tabular-nums dark:text-neutral-50">6</span> of <span className="font-medium text-neutral-950 tabular-nums dark:text-neutral-50">48</span> payouts</p>
                        <a href="#" className="rounded-sm text-sm font-medium text-zinc-950 underline decoration-zinc-950/30 underline-offset-4 transition-colors duration-150 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-50 dark:decoration-zinc-50/30 dark:focus-visible:outline-zinc-50">View all payouts</a>
                    </div>
                </div>
            </div>
        </div>
    )
}