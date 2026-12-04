import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/config/db";
import { verifyDbToken } from "@/lib/auth";
import Cookie from "@/lib/models/cookie";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    if (!(await verifyDbToken(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const { id } = await params;
    const client = await Cookie.findById(id);
    if (!client || client.is_deleted) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    return NextResponse.json(client, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    if (!(await verifyDbToken(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const updated = await Cookie.findByIdAndUpdate(id, body, { new: true });
    if (!updated) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update order" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    if (!(await verifyDbToken(req))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const { id } = await params;
    const deleted = await Cookie.findByIdAndUpdate(id, { is_deleted: true }, { new: true });
    if (!deleted) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    return NextResponse.json({ success: true, message: "Order soft-deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
