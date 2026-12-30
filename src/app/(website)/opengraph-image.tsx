import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card used when the site is shared. No invented claims. */
export default async function OpengraphImage() {
  const logo = (await readFile(join(process.cwd(), "public/images/logo.svg"), "utf8")).replaceAll("#215d33", "#ffffff");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d2418", color: "#fff", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#b5ebc4" }}>Carbon market services · India</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>CARBON PROJECTS</span>
          <span>AND CREDITS,</span>
          <span style={{ color: "#b5ebc4" }}>EXPLAINED CLEARLY.</span>
        </div>
        <img src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`} alt="" width={349} height={48} />
      </div>
    ),
    size,
  );
}
