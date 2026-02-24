import { ImageType } from "@/types/image";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export async function getImagesForceCache() :Promise<ImageType[]>{
 console.log("Fetching with force-cache")  ;
 const res = await fetch(`${BASE_URL}/api/images`,{
    cache:"force-cache",
    next:{
        tags:["images"],
    },
 });

 return res.json();
}


export async function getImageNoStore():Promise<ImageType[]> {
    console.log("Fetching with no-store")
    const res = await fetch(`${BASE_URL}/api/images`,{
        cache:"no-store",
    })

    return res.json();
}