import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { cacheLife, cacheTag } from "next/cache";

if (!process.env.AWS_REGION || !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
  throw new Error("Missing required AWS environment variables in .env file!");
}

const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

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
    console.error("Secure Server S3 Fetch Failed:", error);
    return [];
  }
}


export async function fetchCakePictures(): Promise<Picture[]> {
  "use cache";
  cacheLife("max");
  cacheTag("cake-gallery"); // Scoped to invalidate just the cakes if needed

  try {
    // Explicit prefix fallback for cakes sub-directory pathing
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
    console.error("Secure Server S3 Fetch Failed (Cakes):", error);
    return [];
  }
}

// Add this inside your app/actions.ts

// New Cookie Gallery specific pictures action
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
    console.error("Secure Server S3 Fetch Failed (Cookies):", error);
    return [];
  }
}
