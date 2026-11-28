"use client"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Pubimg } from "../functions/puburl"
interface searchtype {
  id: number | string
  title: string
  detail: string
  status: string
  catagory: string
  thumnailimg_url:string
  created_at: string | Date
  updated_at: string | Date
}
export interface setsearchtype {
  data: searchtype;
}
export default function SearchContent() {
  const searchParams = useSearchParams()
  const search = searchParams.get("search")
  // เก็บเป็น searchtype โดยตรงให้ตรงกับ json.data
  const [searchdata, setsearchdata] = useState<searchtype | null>(null)
  useEffect(() => {
    if (!search) return

    const searchfunction = async () => {
      await fetch(`/api/courses/search?search=${(search)}`)
        .then(async (res) => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`)
          }
          return res.json()
        })
        .then((json) => {
          setsearchdata(json?.data ?? null)
        })
        .catch((err) => {
          console.log(err)
          if (err instanceof Error) {
            console.log("Error:" + err.message + err.name)
          } else {
            console.log("Error:" + err)
          }
        })
    }

    searchfunction()
  }, [search])

  if (!search) return <p>กรุณาใส่คำค้นหา</p>
  if (!searchdata) return <p>กำลังโหลด...</p>
  return (
    <section className="mx-auto py-8 sm:py-16 lg:py-20">
      <article>
        <div>
          <header className="">
            <p className="mx-auto max-w-3xl px-4 sm:px-6"></p>

            <h1 className="leading-tighter font-heading mx-auto mb-8 max-w-3xl px-4 text-4xl font-bold tracking-tighter sm:px-6 md:text-5xl">
              หัวข้อ : {searchdata.title}
            </h1>
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="border-t dark:border-slate-700" />
            </div>
          </header>
          <div
            className="prose-md prose-headings:font-heading prose-headings:leading-tighter container prose prose-lg mx-auto mt-8 max-w-3xl px-6 prose-headings:font-bold prose-headings:tracking-tighter prose-a:text-primary-600 prose-img:rounded-md prose-img:shadow-lg dark:prose-invert dark:prose-headings:text-slate-300 dark:prose-a:text-primary-400 sm:px-6 lg:prose-xl"
            dangerouslySetInnerHTML={{__html:searchdata.detail}}
          />
          <img
              src={`${Pubimg}${searchdata.thumnailimg_url}`}
              className="mx-auto mt-4 mb-6 max-w-full bg-gray-400 dark:bg-slate-700 sm:rounded-md lg:max-w-6xl"
              sizes="(max-width: 900px) 400px, 900px"
              alt={searchdata.title}
              loading="eager"
              width={900}
              height={480}
            />
        </div>
      </article>
    </section>
  )
}