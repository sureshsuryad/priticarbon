/**
 * Deterministic "contour map" artwork for the hero: closed, non-crossing rings
 * that drift like terrain lines. Generated on the server, so no image file and
 * the same drawing on every render.
 */

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

type Pt = [number, number];

/** Closed Catmull-Rom spline through the points, as a cubic Bézier path. */
function smoothClosed(points: Pt[]) {
  const n = points.length;
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(points[0]![0])},${f(points[0]![1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n]!, p1 = points[i]!, p2 = points[(i + 1) % n]!, p3 = points[(i + 2) % n]!;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + "Z";
}

export type Contour = { d: string; index: number };

export function contourRings({ size = 1000, rings = 17, seed = 7 } = {}): Contour[] {
  const rand = rng(seed);
  const harmonics = [2, 3, 5, 7].map((k) => ({ k, phase: rand() * Math.PI * 2, drift: (rand() - 0.5) * 0.5, amp: 0.5 + rand() }));
  const cx = size * 0.52, cy = size * 0.5;
  const out: Contour[] = [];
  for (let i = 0; i < rings; i++) {
    const r = 26 + i * 27;
    const wobble = 4 + i * 1.6;
    const ox = cx - i * 4.2, oy = cy + i * 2.4; // rings lean like a hillside
    const pts: Pt[] = [];
    const steps = 84;
    for (let s = 0; s < steps; s++) {
      const t = (s / steps) * Math.PI * 2;
      let dr = 0;
      for (const h of harmonics) dr += (Math.sin(h.k * t + h.phase + i * h.drift) * h.amp * wobble) / h.k;
      const stretch = 1 + i * 0.012; // slightly elliptical outwards
      pts.push([ox + Math.cos(t) * (r + dr) * stretch, oy + Math.sin(t) * (r + dr)]);
    }
    out.push({ d: smoothClosed(pts), index: i });
  }
  return out;
}
