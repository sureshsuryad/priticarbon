import { createHash } from "node:crypto";

/** The secret that keeps IP hashes from being guessed. scripts/migrate.ts checks it too, so a build without one fails. */
export function ipSalt(): string {
  const salt = process.env.IP_HASH_SALT || process.env.SESSION_SECRET;
  if (salt) return salt;
  if (process.env.DATABASE_URL) throw new Error("Set SESSION_SECRET (or IP_HASH_SALT) before using a real database.");
  return "priticarbon-dev-salt"; // local test database only
}

/** Hash an IP so rate limiting works without storing raw addresses. */
export function hashIp(ip: string | null | undefined): string | null {
  if (!ip) return null;
  return createHash("sha256").update(`${ipSalt()}:${ip}`).digest("hex").slice(0, 32);
}

export function clientIp(headers: Headers): string | null {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip");
}

/**
 * CSRF defence for cookie-authenticated routes: browsers always send Origin on
 * cross-site POST/PATCH/DELETE, so reject any request whose Origin is another site.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return request.method === "GET" || request.method === "HEAD";
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function sha256Hex(data: string | Uint8Array): string {
  return createHash("sha256").update(data).digest("hex");
}
