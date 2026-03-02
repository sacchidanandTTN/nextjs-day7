import { ImageType } from "@/types/image";

const BASE_URL =process.env.NEXT_PUBLIC_BASE_URL;

export async function getImagesForceCache() :Promise<ImageType[]>{
    
 console.log("Fetching with force-cache")  ;
 try {
     const res = await fetch(`${BASE_URL}/api/images`,{
        cache:"force-cache",
        next:{
            tags:["images"],
        },
     });
    if(!res.ok){
        throw new Error(`Failed to fetch images : ${res.status}`)
    }
     return  res.json();
    
 } catch (error) {
    throw new Error(
        error instanceof Error
        ?error.message
        :"unexpected  error while fetching images"
    )
 }
}


export async function getImageNoStore():Promise<ImageType[]> {
    console.log("Fetching with no-store")

    try {
        const res = await fetch(`${BASE_URL}/api/images`,{
            cache:"no-store",
        })
    if(!res.ok){
        throw new Error(`Failed to fetch images : ${res.status}`)
    }
        return  res.json();
        
    } catch (error) {
         throw new Error(
        error instanceof Error
        ?error.message
        :"unexpected  error while fetching images"
    )
    }
}