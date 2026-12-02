import { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { dbConnect } from "@/lib/config/db";
import Admin from "@/lib/models/admin";

export async function verifyDbToken(req: NextRequest): Promise<boolean> {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) return false;

    const token = authHeader.slice(7);
    if (!token || !process.env.TOKEN_KEY) return false;

    try {
        const secret = new TextEncoder().encode(process.env.TOKEN_KEY);
        await jwtVerify(token, secret);

        await dbConnect();
        const admin = await Admin.findOne({ token });
        return Boolean(admin);
    } catch {
        return false;
    }
}
