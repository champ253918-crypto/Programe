"use client"
import React, { Suspense, useEffect, useRef, useMemo, useState } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    SortingState,
    PaginationState,
    RowSelectionState
} from '@tanstack/react-table';
import Link from 'next/link';
import Dropdownmenu from './dropdownmenu/dropdownmenu';
import { Time } from '@/app/functions/time';
interface ProgrammingClass {
    id: number | string;
    title: string;
    catagory: string;
    status: string;
    created_at: string;
    updated_at: string
}


function IndeterminateCheckbox({
    indeterminate,
    className = "",
    ...rest
}: { indeterminate?: boolean } & any) {
    const ref = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (ref.current && typeof indeterminate === "boolean") {
            ref.current.indeterminate = !rest.checked && indeterminate;
        }
    }, [indeterminate, rest.checked]);

    return <input type="checkbox" ref={ref} className={className} {...rest} />;
}
export default function Datatable() {
    //data = set data api courses 
    const [data, setdata] = useState<ProgrammingClass[]>([]);
    // sort data
    const [sorting, setSorting] = useState<SortingState>([]);
    // pagination
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0, // เริ่มต้นที่หน้า 0 (หน้าแรก)
        pageSize: 10, // แสดง 10 แถวต่อหน้า
    });
    // select row
    const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
    const [deletemessage, setmessagedelete] = useState<string | null>(null);
    // open/close menu couse
    const [buttoncouse,setcouse] = useState<boolean>(false)
    // get data api
    useEffect(() => {
        async function clouseprogramm() {
            try {
                const response = await fetch("/api/courses", {
                    method: "GET"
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
    // set colum 
    const columns = useMemo(() => [
        {
            // checkbox selection
            accessorKey: "select",
            header: ({ table }: any) => (
                <div className="flex items-center mb-4">
                    <IndeterminateCheckbox
                        id="select-all-checkbox"
                        checked={table.getIsAllRowsSelected()}
                        indeterminate={table.getIsSomeRowsSelected()}
                        onChange={table.getToggleAllRowsSelectedHandler()}
                        className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
                    />
                </div>
            ),
            cell: ({ row }: any) => {
                const checkboxId = `select-row-${row.id}`;
                return (
                    <div className="flex items-center mb-4">
                        <IndeterminateCheckbox
                            id={checkboxId}
                            checked={row.getIsSelected()}
                            disabled={!row.getCanSelect()}
                            indeterminate={row.getIsSomeSelected()}
                            onChange={row.getToggleSelectedHandler()}
                            className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
                        />
                        <label
                            htmlFor={checkboxId}
                            className="select-none ms-2 text-sm font-medium text-heading"
                        >
                        </label>
                    </div>
                );
            },
        },
        // sort id
        {
            accessorKey: 'id',
            header: 'ลำดับ',
        },
        // title summary
        {
            accessorKey: 'title',
            header: 'หัวข้อ',
            cell: ({ row }: any) => {
                const title = row.original.title;
                return (
                    <div>
                        <Link href={`/searchforcouse/?search=${title}`}
                            className='hover:text-blue-500'
                        >
                            {title ?? "-"}
                        </Link>
                    </div>
                )
            }
        },
        {
            accessorKey: 'catagory',
            header: 'หมวดหมู่',
        },
        {
            accessorKey: 'status',
            header: 'สถานะ',
        },
        // timecreate at
        {
            accessorKey: 'created_at',
            header: 'สร้างเมื่อ',
            cell: ({ row }:any) => {
                const timecreate:string = row.original.created_at;
                const create_attime = Time(timecreate);
                return(
                    <div>
                        {create_attime}
                    </div>
                )
            }
        },
        // time update at
        {
            accessorKey: 'updated_at',
            header: 'อัพเดทเมื่อ',
            cell: ({ row }:any) => {
                const timeupdate:string = row.original.updated_at;
                const update_attime = Time(timeupdate);
                console.log(update_attime);
                return(
                    <div>
                        {update_attime}
                    </div>
                )
            }
        },

    ], []);

    // set table 
    const table = useReactTable({
        data,
        columns,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            pagination,
            rowSelection,
        },
        getRowId: (row) => String(row.id),
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),         // เปิดใช้งาน Client Sorting
    });
    const selectedRows = table.getSelectedRowModel().rows;
    const selectedCount = selectedRows.length;

    // effect for deleted send api deleted data state
    const handlechangedelete = async () => {
        const dataToDelete = selectedRows.map((r) => r.original);
        console.log("รายการที่เลือก:", dataToDelete);

        try {
            const response = await fetch("/api/courses/delete", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dataToDelete)
            })
            if (response.ok) {
                const data = await response.json();
                setmessagedelete(data?.message)
            }

        } catch (err) {
            if (err instanceof Error) {
                console.log("Log Error:" + err.message)
            } else {
                console.log("Log Error:" + err)
            }
        }


    }
    return (
        <div className="w-full px-3 sm:px-4 md:px-6">
            <div
                id="tb-people"
                className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800"
            >
                {/* ===== Header ===== */}
                <div className="flex flex-col gap-3 border-b border-neutral-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-neutral-800">
                    <div className="min-w-0">
                        <h2
                            id="tb-people-title"
                            className="text-base font-semibold text-neutral-950 sm:text-lg dark:text-neutral-50"
                        >
                            ตัวอย่างข้อมูล datatable
                        </h2>
                        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                            ตัวอย่างข้อมูลใน datatable
                        </p>
                    </div>

                    {/* ใช้ Link เป็นปุ่มโดยตรง (ห้ามซ้อน <a> ใน <button>) */}
                    <div className='flex flex-col text-sm relative'>
                        <button
                            onClick={()=>setcouse(!buttoncouse)}
                            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px sm:w-auto dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
                        >
                            <svg
                                className="size-4 shrink-0"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <line x1="19" x2="19" y1="8" y2="14" />
                                <line x1="22" x2="16" y1="11" y2="11" />
                            </svg>
                            สร้างเนื้อหา
                        </button>
                        {buttoncouse &&(
                            <Dropdownmenu/>
                        )}
                    </div>
                </div>

                {/* ===== แถบรายการที่เลือก ===== */}
                {selectedCount > 0 && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-blue-100 bg-blue-50 px-4 py-3 text-sm sm:px-5 dark:border-blue-900/40 dark:bg-blue-950/30">
                        <span className="font-medium text-blue-900 dark:text-blue-200">
                            เลือกแล้ว {selectedCount} รายการ
                        </span>
                        {deletemessage && (
                            <span className="text-green-600 dark:text-green-400">{deletemessage}</span>
                        )}
                        <button
                            type="button"
                            onClick={handlechangedelete}
                            className="ml-auto inline-flex h-9 items-center rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                        >
                            ลบรายการที่เลือก
                        </button>
                    </div>
                )}

                {/* ===== Desktop / Tablet: ตาราง (md ขึ้นไป) ===== */}
                <div className="hidden overflow-x-auto md:block [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-300 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-700">
                    <table className="min-w-full divide-y divide-neutral-200 text-sm dark:divide-neutral-800">
                        <thead className="bg-neutral-50 dark:bg-neutral-800/60">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => {
                                        const canSort = header.column.getCanSort();
                                        const sorted = header.column.getIsSorted();
                                        return (
                                            <th
                                                key={header.id}
                                                scope="col"
                                                onClick={header.column.getToggleSortingHandler()}
                                                className={`whitespace-nowrap px-4 py-3 text-left text-sm font-semibold text-neutral-700 lg:px-6 dark:text-neutral-200 ${canSort ? 'cursor-pointer select-none hover:bg-neutral-100 dark:hover:bg-neutral-800' : ''
                                                    }`}
                                            >
                                                <span className="inline-flex items-center gap-1.5">
                                                    {header.isPlaceholder
                                                        ? null
                                                        : flexRender(header.column.columnDef.header, header.getContext())}
                                                    {sorted === 'asc' && <span aria-hidden="true">▲</span>}
                                                    {sorted === 'desc' && <span aria-hidden="true">▼</span>}
                                                </span>
                                            </th>
                                        );
                                    })}
                                </tr>
                            ))}
                        </thead>

                        <tbody className="divide-y divide-neutral-100 bg-white dark:divide-neutral-800 dark:bg-neutral-900">
                            {table.getRowModel().rows.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={table.getAllColumns().length}
                                        className="px-6 py-12 text-center text-neutral-500 dark:text-neutral-400"
                                    >
                                        ยังไม่มีข้อมูล
                                    </td>
                                </tr>
                            ) : (
                                table.getRowModel().rows.map((row) => (
                                    <tr
                                        key={row.id}
                                        className={`transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/50 ${row.getIsSelected() ? 'bg-blue-50/60 dark:bg-blue-950/20' : ''
                                            }`}
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <td
                                                key={cell.id}
                                                className="px-4 py-3 text-left align-middle text-neutral-800 lg:px-6 dark:text-neutral-200"
                                            >
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* ===== Mobile: การ์ด (ต่ำกว่า md) ===== */}
                <ul className="divide-y divide-neutral-100 md:hidden dark:divide-neutral-800">
                    {table.getRowModel().rows.length === 0 && (
                        <li className="px-4 py-10 text-center text-sm text-neutral-500 dark:text-neutral-400">
                            ยังไม่มีข้อมูล
                        </li>
                    )}
                    {table.getRowModel().rows.map((row) => (
                        <li
                            key={row.id}
                            className={`px-4 py-3 ${row.getIsSelected() ? 'bg-blue-50/60 dark:bg-blue-950/20' : ''}`}
                        >
                            <dl className="grid grid-cols-[7rem_1fr] gap-x-3 gap-y-2 text-sm">
                                {row.getVisibleCells().map((cell) => {
                                    const header = cell.column.columnDef.header;
                                    const label = typeof header === 'string' ? header : cell.column.id;
                                    return (
                                        <div key={cell.id} className="contents">
                                            <dt className="text-neutral-500 dark:text-neutral-400">{label}</dt>
                                            <dd className="min-w-0 break-words text-neutral-900 dark:text-neutral-100">
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </dd>
                                        </div>
                                    );
                                })}
                            </dl>
                        </li>
                    ))}
                </ul>

                {/* ===== Pagination ===== */}
                <div className="flex flex-col gap-3 border-t border-neutral-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-neutral-800">
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        หน้า{' '}
                        <span className="font-semibold text-neutral-900 tabular-nums dark:text-neutral-50">
                            {table.getState().pagination.pageIndex + 1}
                        </span>{' '}
                        จาก{' '}
                        <span className="font-semibold text-neutral-900 tabular-nums dark:text-neutral-50">
                            {table.getPageCount()}
                        </span>
                        <span className="ml-2 hidden sm:inline">
                            (ทั้งหมด {table.getFilteredRowModel().rows.length} รายการ)
                        </span>
                    </p>

                    <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                        <button
                            type="button"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-neutral-300 bg-white px-3.5 text-sm font-medium text-neutral-700 shadow-sm transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-500"
                        >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                            ก่อนหน้า
                        </button>

                        <button
                            type="button"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-neutral-300 bg-white px-3.5 text-sm font-medium text-neutral-700 shadow-sm transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-500"
                        >
                            ถัดไป
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}