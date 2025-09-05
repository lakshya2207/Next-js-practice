
import { NextResponse } from "next/server";
import { headers } from "next/headers";

export async function GET() {
  // const reqHeaders = new Headers(req.headers)
  // console.log('reqHeaders.get("Authorization")',reqHeaders.get("Authorization"));
  // console.log('reqHeaders',reqHeaders);
  const headerList = await headers();
  headerList.forEach((header) => console.log("header", header));

  console.log(
    'headerList.get("Authorization")',
    headerList.get("Authorization")
  );

  return new Response(JSON.stringify({ msg: "Request received" }));
}
// app/api/login/route.ts

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Basic validation
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    // Dummy user check (replace with DB query or external auth)
    if (email === "user@example.com" && password === "password123") {
      // Redirect to home page after successful login
      const response = NextResponse.redirect(new URL("/", request.url));

      // Optional: Set cookie here
      // response.cookies.set('auth-token', 'dummy-token', { httpOnly: true });

      return response;
    } else {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error", error },
      { status: 500 }
    );
  }
}
