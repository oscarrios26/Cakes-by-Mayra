import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/config/db";
import { verifyDbToken } from "@/lib/auth";
import Cake from "@/lib/models/cake";


export async function GET(req: NextRequest) {
  if (!(await verifyDbToken(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    await dbConnect();
    const clients = await Cake.find({ is_deleted: false }).sort({ createdAt: -1 });
    return NextResponse.json(clients, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const newClient = await Cake.create(body);
    return NextResponse.json(newClient, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process inquiry" }, { status: 400 });
  }
}
