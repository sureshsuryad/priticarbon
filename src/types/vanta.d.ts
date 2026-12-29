declare module "vanta/dist/vanta.globe.min" {
  import type { Group, LineSegments, PerspectiveCamera, Scene, WebGLRenderer } from "three";

  /** The parts of Vanta's globe this site uses. */
  type GlobeEffect = {
    t: number;
    req: number;
    prevNow: number;
    renderer: WebGLRenderer;
    scene: Scene;
    camera: PerspectiveCamera;
    cont2: Group;
    sphere: LineSegments;
    linesMesh2: LineSegments;
    linesMesh3: LineSegments;
    onUpdate(): void;
    onResize?(): void;
    animationLoop(): void;
    destroy(): void;
  };
  export default function GLOBE(options: Record<string, unknown>): GlobeEffect;
}
