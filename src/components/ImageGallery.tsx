import { getImagesForceCache } from "@/lib/fetchImage";
import Image from "next/image";

export default async function ImageGallery() {
    const images = await getImagesForceCache();
    return (
        <div className="grid grid-cols-2 gap-4 mt-6">
            {
                images.map((img)=>(
                    <Image
                    key={img.id}
                    src={img.url}
                    alt="Random Image"
                    width={500}
                    height={300}
                    className="rounded-lg"
                    />
                ))
            }
        </div>
    )
}