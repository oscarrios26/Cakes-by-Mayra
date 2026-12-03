import { NextResponse, NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (req.method === "POST" && (pathname === "/api/cake-clients" || pathname === "/api/cookie-clients")) {
    return NextResponse.next();
  }

  const tokenKey = process.env.TOKEN_KEY;
  if (!tokenKey) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }

  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized: Missing token" }, { status: 401 });
  }

  const token = authHeader.substring(7).trim();

  try {
    const secret = new TextEncoder().encode(tokenKey);
    await jwtVerify(token, secret);

    return NextResponse.next();
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized: Invalid or expired token" }, { status: 401 });
  }
}

export const config = {
  matcher: [
    "/api/cake-clients",
    "/api/cake-clients/:path*",
    "/api/cookie-clients",
    "/api/cookie-clients/:path*",
  ],
};
