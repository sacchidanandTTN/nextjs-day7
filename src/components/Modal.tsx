"use client"

import { useEffect } from "react";

interface Props{
    onClose:()=>void;
}

export default function Modal({onClose}:Props){
    useEffect(()=>{
        console.log("Modal mounted (dynamic import confirmed)")

    },[])

    return(
        <div className="fixed flex items-center justify-center bg-black">
            <div className="bg-white p-6 rounded-lg">
                <h2 className="text-xl font-bold">
                    Dynamic Modal
                </h2>
                <button 
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
                 onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    )
}