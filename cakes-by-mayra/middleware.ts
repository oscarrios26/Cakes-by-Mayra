import { NextResponse, NextRequest} from "next/server";
import { jwtVerify } from "jose"; 

export async function middleware(req: NextRequest) {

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
    "/api/cake-clients/:id+",
    "/api/cookie-clients/:id+",
  ],
};
