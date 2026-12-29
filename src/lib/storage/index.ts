import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

// Private document storage. Files are NEVER placed under /public and are only
// served through the authenticated admin download route.
//
// - S3-compatible storage (Cloudflare R2, AWS S3, Neon Object Storage, ...)
//   when S3_BUCKET is set. Required on Vercel, whose filesystem is temporary.
// - Local disk under ./storage (outside /public) for development.

const s3Configured = () => Boolean(process.env.S3_BUCKET);

export function storageMode(): "s3" | "local" | "unavailable" {
  if (s3Configured()) return "s3";
  if (process.env.VERCEL) return "unavailable";
  return "local";
}

const localRoot = () => path.join(process.cwd(), "storage", "uploads");

async function s3() {
  const { S3Client, PutObjectCommand, GetObjectCommand } = await import("@aws-sdk/client-s3");
  const client = new S3Client({
    region: process.env.S3_REGION ?? "auto",
    endpoint: process.env.S3_ENDPOINT || undefined,
    forcePathStyle: Boolean(process.env.S3_ENDPOINT),
    credentials:
      process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
        ? {
            accessKeyId: process.env.S3_ACCESS_KEY_ID,
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
          }
        : undefined,
  });
  return { client, PutObjectCommand, GetObjectCommand, bucket: process.env.S3_BUCKET! };
}

export function newStorageKey(leadId: string, fileName: string) {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "bin";
  return `leads/${leadId}/${randomUUID()}.${ext}`;
}

export async function putObject(key: string, bytes: Uint8Array, contentType: string) {
  const mode = storageMode();
  if (mode === "unavailable") throw new Error("Document storage is not configured (set S3_BUCKET).");
  if (mode === "s3") {
    const { client, PutObjectCommand, bucket } = await s3();
    await client.send(
      new PutObjectCommand({ Bucket: bucket, Key: key, Body: bytes, ContentType: contentType }),
    );
    return;
  }
  const file = path.join(localRoot(), key);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, bytes, { flag: "wx" });
}

export async function getObject(key: string): Promise<Uint8Array> {
  if (key.includes("..")) throw new Error("Invalid key");
  if (storageMode() === "s3") {
    const { client, GetObjectCommand, bucket } = await s3();
    const res = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    return await res.Body!.transformToByteArray();
  }
  return new Uint8Array(await readFile(path.join(localRoot(), key)));
}
