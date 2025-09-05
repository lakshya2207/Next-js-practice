import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookeisStore = await cookies();
  const cookeisList = cookeisStore.getAll();
  console.log("cookeisList", cookeisList);
  cookeisStore.set("user","username")

  return new NextResponse("<h1>Header</h1>", {
    headers: {
      "Content-Type": "text/html",
      "Set-cookie": "theme=dark",
    },
  });
}
