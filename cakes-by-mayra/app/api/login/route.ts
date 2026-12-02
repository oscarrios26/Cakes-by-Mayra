import { NextRequest, NextResponse } from "next/server";
import { SignJWT } from "jose";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/lib/config/db";
import Admin from "@/lib/models/admin";

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const { username, password } = await req.json();
        console.log('this is api route', username, password)
        if (!username || !password) {
            return NextResponse.json(
                { error: "Username and password are required" },
                { status: 400 }
            );
        }

        const admin = await Admin.findOne({ username }).select("+password");
        console.log(admin)
        if (!admin || !admin.password) {
            return NextResponse.json(
                { error: "Invalid username or password" },
                { status: 401 }
            );
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return NextResponse.json(
                { error: "Invalid username or password" },
                { status: 401 }
            );
        }

        const secret = new TextEncoder().encode(process.env.TOKEN_KEY);
        const token = await new SignJWT({ username: admin.username, role: "admin" })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("24h")
            .sign(secret);

        admin.token = token;
        await admin.save();

        return NextResponse.json({ success: true, token }, { status: 200 });
    } catch (error) {
        console.error("POST /api/login error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
