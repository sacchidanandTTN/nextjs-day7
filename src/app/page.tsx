"use client"
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { revalidateImages } from "./actions/revalidate";
import ImageGallery from "@/components/ImageGallery";

const DynamicModel = dynamic(()=>import ("@/components/Modal"),{
  ssr:false,
})


export default function Home() {
  const [open,setOpen] = useState(false);
  return (
   <main>
    <h1 className="text-3xl font-bold">
      Caching Practice
    </h1>

    <button
    onClick={()=>setOpen(true)}
    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
    >
       Modal
    </button>
    {open && <DynamicModel onClose={()=>setOpen(false)}/>}

      <form action={revalidateImages}>

        <button 
        type="submit"
        className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
        >
          Revalidate Cache
        </button>
      </form>
      <ImageGallery/>
   </main>
  );
}
