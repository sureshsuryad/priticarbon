import "server-only";
import type { z } from "zod";
import { error, json, validationError } from "./api";
import { getDb } from "./db";
import { RateLimitedError, submitEnquiry, type EnquiryInput } from "./leads";
import { clientIp, hashIp } from "./security";
import { putObject, storageMode } from "./storage";
import { checkFiles, MAX_FILES, MAX_TOTAL_BYTES } from "./storage/files";
import { MIN_FILL_SECONDS } from "./validation/enquiries";

/**
 * Shared POST handler for the public enquiry endpoints.
 * JSON body, or multipart/form-data with a `data` JSON field plus `files`.
 */
export async function handleEnquiry(
  request: Request,
  pick: (body: Record<string, unknown>) => { type: EnquiryInput["type"]; schema: z.ZodType } | null,
  { allowFiles = false } = {},
) {
  const contentType = request.headers.get("content-type") ?? "";
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_TOTAL_BYTES + 256 * 1024) return error(413, "The submission is too large. Attachments must total 4 MB or less.");

  let body: Record<string, unknown>;
  let rawFiles: File[] = [];
  try {
    if (contentType.startsWith("multipart/form-data")) {
      if (!allowFiles) return error(415, "Attachments are not accepted on this form.");
      const form = await request.formData();
      body = JSON.parse(String(form.get("data") ?? "{}"));
      rawFiles = form.getAll("files").filter((f): f is File => f instanceof File);
    } else {
      body = (await request.json()) as Record<string, unknown>;
    }
  } catch {
    return error(400, "Invalid request.");
  }
  if (!body || typeof body !== "object") return error(400, "Invalid request.");

  const picked = pick(body);
  if (!picked) return error(400, "Unknown enquiry type.");

  const parsed = picked.schema.safeParse(body);
  if (!parsed.success) return validationError(parsed.error);
  const data = parsed.data as { website?: string; startedAt: number };

  // Bots: honeypot filled, or submitted faster than a person could type.
  // Reply as if successful so they learn nothing, but store nothing.
  const tooFast = Date.now() - data.startedAt < MIN_FILL_SECONDS * 1000;
  if (data.website || tooFast) return json({ reference: "PC-RECEIVED" }, { status: 201 });

  let files;
  if (rawFiles.length) {
    if (rawFiles.length > MAX_FILES) return error(422, `Attach up to ${MAX_FILES} files.`);
    if (storageMode() === "unavailable")
      return error(503, "Document uploads are temporarily unavailable. Please submit without attachments and we will request them by email.");
    const checked = checkFiles(
      await Promise.all(rawFiles.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) }))),
    );
    if (!checked.ok) return error(422, checked.error);
    files = checked.files;
  }

  try {
    const db = await getDb();
    const result = await submitEnquiry(db, { type: picked.type, data: parsed.data } as EnquiryInput, {
      ipHash: hashIp(clientIp(request.headers)),
      userAgent: request.headers.get("user-agent"),
      source: request.headers.get("referer"),
      files,
      storeFile: putObject,
    });
    return json({ reference: result.reference }, { status: 201 });
  } catch (e) {
    if (e instanceof RateLimitedError)
      return error(429, "You have sent several enquiries in a short time. Please wait a few minutes and try again.");
    console.error("Enquiry submission failed", e);
    return error(500, "We couldn't save your enquiry. Please try again, or email us directly.");
  }
}
