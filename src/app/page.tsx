export const dynamic = "force-dynamic"

import ImageGallery from "@/components/ImageGallery"
import ClientSection from "@/components/ClientSection"

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Next.js Fetch Caching Demo
      </h1>

      {/* Client Interactive Section */}
      <ClientSection />

      <h2 className="mt-10 text-xl font-semibold">
        Force Cache
      </h2>
      <ImageGallery type="force" />

      <h2 className="mt-10 text-xl font-semibold">
        No Store
      </h2>
      <ImageGallery type="no-store" />
    </div>
  )
}