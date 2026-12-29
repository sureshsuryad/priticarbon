import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { getCurrentUser, type SessionUser } from "./auth";
import { isSameOrigin } from "./security";

export function json<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function error(status: number, message: string, fieldErrors?: Record<string, string[]>) {
  return NextResponse.json({ error: message, fieldErrors }, { status });
}

export function validationError(err: z.ZodError) {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".") || "_form";
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return error(422, "Please check the highlighted fields.", fieldErrors);
}

type Guarded =
  | { ok: true; user: SessionUser }
  | { ok: false; response: NextResponse };

/**
 * Server-side authorisation for every admin API route.
 * Hiding a button in the UI is not security; this is.
 */
export async function guardAdmin(request: Request, role?: "admin"): Promise<Guarded> {
  if (!isSameOrigin(request)) return { ok: false, response: error(403, "Cross-site request blocked.") };
  const user = await getCurrentUser();
  if (!user) return { ok: false, response: error(401, "Please sign in.") };
  if (role === "admin" && user.role !== "admin")
    return { ok: false, response: error(403, "Only administrators can do this.") };
  return { ok: true, user };
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}
