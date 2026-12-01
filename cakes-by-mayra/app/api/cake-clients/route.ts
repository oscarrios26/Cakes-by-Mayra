import { NextRequest, NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import crypto from "crypto";
import { dbConnect } from "@/lib/config/db";
import Cake from "@/lib/models/cake";


export async function GET() {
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
