import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/config/db";
import { verifyDbToken } from "@/lib/auth";
import Cookie from "@/lib/models/cookie";

export async function GET(req: NextRequest) {
  try {
    if (!(await verifyDbToken(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const clients = await Cookie.find({ is_deleted: false }).sort({ createdAt: -1 });
    return NextResponse.json(clients, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const newClient = await Cookie.create(body);
    return NextResponse.json(newClient, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process inquiry" }, { status: 400 });
  }
}
