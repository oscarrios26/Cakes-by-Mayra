"use server"
import { ListObjectsV2Command, PutObjectCommand } from "@aws-sdk/client-s3";
import { cacheLife, cacheTag } from "next/cache";
import { s3Client } from "../lib/s3"

if (!process.env.AWS_REGION || !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
  throw new Error("Missing required AWS environment variables in .env file!");
}

interface Picture {
  Key: string;
}

export async function fetchHomePictures(): Promise<Picture[]> {
  "use cache";
  cacheLife("max");
  cacheTag("home-gallery");

  try {
    const prefix = process.env.NEXT_PUBLIC_PREFIX

    const command = new ListObjectsV2Command({
      Bucket: process.env.BUCKET_NAME,
      Prefix: prefix,
    });

    const response = await s3Client.send(command);

    if (!response || !response.Contents) return [];

    return response.Contents
      .filter((item) => item.Key !== prefix)
      .map((item) => ({ Key: item.Key! }));
  } catch (error) {
    return [];
  }
}


export async function fetchCakePictures(): Promise<Picture[]> {
  "use cache";
  cacheLife("max");
  cacheTag("cake-gallery");

  try {
    const prefix = process.env.NEXT_PUBLIC_CAKES_PREFIX || "cakes/";

    const command = new ListObjectsV2Command({
      Bucket: process.env.BUCKET_NAME,
      Prefix: prefix,
    });

    const response = await s3Client.send(command);
    if (!response || !response.Contents) return [];

    return response.Contents
      .filter((item) => item.Key !== prefix)
      .map((item) => ({ Key: item.Key! }));
  } catch (error) {
    return [];
  }
}


export async function fetchCookiePictures(): Promise<Picture[]> {
  "use cache";
  cacheLife("max");
  cacheTag("cookie-gallery");

  try {
    const prefix = process.env.NEXT_PUBLIC_COOKIES_PREFIX || "cookies/";

    const command = new ListObjectsV2Command({
      Bucket: process.env.BUCKET_NAME,
      Prefix: prefix,
    });

    const response = await s3Client.send(command);
    if (!response || !response.Contents) return [];

    return response.Contents
      .filter((item) => item.Key !== prefix)
      .map((item) => ({ Key: item.Key! }));
  } catch (error) {
    return [];
  }
}


export async function uploadToS3(formData: FormData): Promise<string> {
  const file = formData.get("file") as File;
  const fileKey = String(formData.get("fileKey") || "");
  const buffer = Buffer.from(await file.arrayBuffer());

  await s3Client.send(
    new PutObjectCommand({
      Bucket: process.env.NEXT_PUBLIC_CAKES_FORM!,
      Key: fileKey,
      Body: buffer,
      ContentType: file.type,
    })
  );

  return fileKey;
}