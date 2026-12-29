import { ImageResponse } from "next/og";

export const alt = "PritiCarbon — Carbon markets. Clearer opportunities.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card used when the site is shared. Text only: no invented claims. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d2418", color: "#fff", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#b5ebc4" }}>CARBON MARKET SERVICES · INDIA</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>CARBON MARKETS.</span>
          <span style={{ color: "#b5ebc4" }}>CLEARER OPPORTUNITIES.</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>PritiCarbon</div>
      </div>
    ),
    size,
  );
}
