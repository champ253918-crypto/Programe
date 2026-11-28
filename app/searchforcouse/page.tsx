import { Suspense } from "react"
import SearchContent from "./SearchContent"

export default function SearchForCoursePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}