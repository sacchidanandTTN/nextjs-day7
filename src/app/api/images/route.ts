import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
    const images = Array.from({length:5}).map((_,index)=>({
        id:index + 1,
        url:`https://picsum.photos/500/300?random=${index+1}`

    }))

    return NextResponse.json(images);
}