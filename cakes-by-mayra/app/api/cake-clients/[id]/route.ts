import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/config/db";
import Cake from "@/lib/models/cake";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/cake-clients/[id]
export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    await dbConnect();
    const { id } = await params;
    const client = await Cake.findById(id);
    if (!client || client.is_deleted) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json(client, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// PUT /api/cake-clients/[id]
export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const updated = await Cake.findByIdAndUpdate(id, body, { new: true });
    if (!updated) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update order" }, { status: 400 });
  }
}

// DELETE /api/cake-clients/[id]
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    await dbConnect();
    const { id } = await params;
    const deleted = await Cake.findByIdAndUpdate(id, { is_deleted: true }, { new: true });
    if (!deleted) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    return NextResponse.json({ success: true, message: "Order soft-deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
