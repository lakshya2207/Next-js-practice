export const dynamic = "force-static";
import { NextResponse } from 'next/server';


export async function GET() {
    const currentTime = new Date();
    const readableTime = currentTime.toLocaleString();
    return NextResponse.json({ time: readableTime });
}