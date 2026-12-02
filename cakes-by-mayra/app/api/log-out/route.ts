import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/config/db";
import Admin from "@/lib/models/admin";

export async function POST(req: NextRequest) {
    try {
        const authHeader = req.headers.get("authorization");
        const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

        if (token) {
            await dbConnect();
            await Admin.updateOne({ token }, { $set: { token: "" } });
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("POST /api/logout error:", error);
        return NextResponse.json({ error: "Logout failed" }, { status: 500 });
    }
}
