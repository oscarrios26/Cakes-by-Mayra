"use server"
import { ListObjectsV2Command, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { cacheLife, cacheTag, updateTag } from "next/cache";
import { s3Client } from "../lib/s3"

if (!process.env.MY_AWS_REGION || !process.env.MY_AWS_ACCESS_KEY_ID || !process.env.MY_AWS_SECRET_ACCESS_KEY) {
  throw new Error("Missing required AWS environment variables in .env file!");
}

interface Picture {
  Key: string;
}

export async function fetchHomePictures(): Promise<Picture[]> {
  "use cache";
  cacheLife("max");
  cacheTag("home-pictures");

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
  cacheTag("cakes-pictures");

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
  cacheTag("cookies-pictures");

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
  try {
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
  } catch (error) {
    throw error;
  }
}


export interface GalleryPicture {
  Key: string;
  url: string;
  lastModified?: string;
}

export type GalleryCategory = "home-pictures" | "cakes-pictures" | "cookies-pictures";

export async function getAdminGalleryPictures(category: GalleryCategory): Promise<GalleryPicture[]> {
  try {
    const command = new ListObjectsV2Command({
      Bucket: process.env.BUCKET_NAME,
      Prefix: `${category}`,
    });

    const response = await s3Client.send(command);
    const bucketUrl = `https://${process.env.BUCKET_NAME}.s3.${process.env.MY_AWS_REGION}.amazonaws.com`;

    return (response.Contents || [])
      .filter((item) => item.Key && !item.Key.endsWith("/"))
      .sort((a, b) => (b.LastModified?.getTime() || 0) - (a.LastModified?.getTime() || 0))
      .map((item) => ({
        Key: item.Key!,
        url: `${bucketUrl}/${item.Key}`,
        lastModified: item.LastModified?.toISOString(),
      }));
  } catch (error) {
    throw error;
  }
}



export async function deleteAdminGalleryPicture(key: string) {
  try {
    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: process.env.BUCKET_NAME!,
        Key: key,
      })
    );

    const category = key.split("/")[0];

    if (category) {
      updateTag(category);
    }
  } catch (error) {
    throw error;
  }
}



export async function uploadAdminGalleryPicture(formData: FormData) {
  try {
    const file = formData.get("files") as File | null;
    const category = formData.get("category") as string | null;

    if (!file || !category) {
      throw new Error("File and category are required.");
    }

    const uniqueId = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
    const safeFileName = file.name.replace(/\s+/g, "-");
    const key = `${category}/${Date.now()}-${uniqueId}-${safeFileName}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    await s3Client.send(
      new PutObjectCommand({
        Bucket: process.env.BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: file.type,
      })
    );

    updateTag(category);

    const bucketUrl = `https://${process.env.BUCKET_NAME}.s3.${process.env.MY_AWS_REGION}.amazonaws.com`;

    return {
      Key: key,
      url: `${bucketUrl}/${key}`,
      lastModified: new Date().toISOString(),
    };
  } catch (error) {
    throw error;
  }
}
