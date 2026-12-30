import type { NextConfig } from "next";

const preview = process.env.VERCEL_ENV === "preview";
const analytics = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? "https://plausible.io" : "";

/**
 * Where the browser may load things from. Next.js puts its page data in inline scripts, and pages are built ahead of
 * time, so inline scripts stay allowed; scripts from any other website do not. Previews also allow Vercel's toolbar.
 */
const contentSecurityPolicy = Object.entries({
  "default-src": ["'self'"],
  "script-src": ["'self'", "'unsafe-inline'", process.env.NODE_ENV === "development" && "'unsafe-eval'", analytics, preview && "https://vercel.live"],
  "style-src": ["'self'", "'unsafe-inline'", preview && "https://vercel.live"],
  "img-src": ["'self'", "data:", "blob:", preview && "https://vercel.live https://vercel.com"],
  "font-src": ["'self'", preview && "https://vercel.live https://assets.vercel.com"],
  "connect-src": ["'self'", analytics, preview && "https://vercel.live wss://ws-us3.pusher.com"],
  "frame-src": [preview ? "https://vercel.live" : "'none'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
})
  .map(([name, sources]) => `${name} ${sources.filter(Boolean).join(" ")}`)
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Dummy company details (src/lib/site.ts) for Vercel previews only. The live site can never show them.
  env: { SAMPLE_DETAILS: process.env.VERCEL_ENV === "preview" || (!process.env.VERCEL && process.env.SAMPLE_DETAILS === "1") ? "1" : "" },
  cacheComponents: true,
  partialPrefetching: true,
  // Embedded Postgres for local development loads WebAssembly at runtime.
  serverExternalPackages: ["@electric-sql/pglite"],
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
