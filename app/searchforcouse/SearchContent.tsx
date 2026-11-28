"use client"

import { useSearchParams } from "next/navigation"

export default function SearchContent() {
  const searchParams = useSearchParams()
  const search = searchParams.get("search")

  return <div>ค้นหา: {search}</div>
}