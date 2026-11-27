import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/config/db"; 
import Cake from "@/lib/models/cake";

// GET /api/cake-clients
export async function GET() {
  try {
    await dbConnect();
    const clients = await Cake.find({ is_deleted: false }).sort({ createdAt: -1 });
    return NextResponse.json(clients, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// POST /api/cake-clients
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
