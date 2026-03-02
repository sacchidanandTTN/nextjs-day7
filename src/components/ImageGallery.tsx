import { getImageNoStore, getImagesForceCache  } from "@/lib/fetchImage";
import Image from "next/image";

interface Props{
    type:"force" | "no-store"
}

export default async function ImageGallery({type}:Props) {
    const images = type === "force" ?
    await getImagesForceCache()
    : await getImageNoStore();
    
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