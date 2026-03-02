"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { revalidateImages } from "@/app/actions/revalidate"

const DynamicModal = dynamic(
  () => import("@/components/Modal"),
  { ssr: false }
)

export default function ClientSection() {
  const [open, setOpen] = useState(false)

  return (
    <div className="mt-4 flex gap-4">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Open Modal
      </button>

      <button
        onClick={async () => {
          await revalidateImages()
          alert("Images revalidated!")
        }}
        className="px-4 py-2 bg-green-600 text-white rounded"
      >
        Revalidate Images
      </button>

      {open && (
        <DynamicModal onClose={() => setOpen(false)} />
      )}
    </div>
  )
}