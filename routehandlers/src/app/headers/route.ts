import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
        

  return new NextResponse("<h1>Header</h1>",{
    headers:{
        "Content-Type":"text/html"
    }
  });
}