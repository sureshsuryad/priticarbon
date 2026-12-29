import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";

/*
 * Vanta's globe, turned into the real Earth: dots on land and a marker on India.
 * Loaded only when the globe is about to be seen (see globe.tsx). Vanta 0.5.24 needs Three.js r134.
 */

const FOREST = 0x0d2418;
const RADIUS = 18; // Vanta's own globe size

/** One bit for each of 6,000 evenly spread points: 1 is land. Made from Natural Earth's public-domain map. */
const POINTS = 6000;
const LAND = "AACAhJAAEJJCAkLAABgYIAdi7MjMPIl5efntr/2dr7/29v7/ztp9eyt/f++t/L2Vsfs3Ut7OysqZOSkzZ+Tk3JyQn3Nzem7OyO25OT0/p+b23Jyem3Nzcm5Oz8m5OT0np+bk3Jyak1MzOm5OzcmZOTUnJ2ZknIyc01Mzak5GzKk5OTknJ+ZUjJiYURNiIk5OyKkZOTEjJ+TkjJiaURMiekZOyegJMTWjJ2TUjJiSURNyak5NyakJMSWnpuTUlJiSU1BiSkpJySkpNSWnpERUlJKSU1BqCk5JwSkoJQWlpGSUlJICU1JqSkpJgSkpJQWkplCQlJICU1IqCEhNhSEhJRWkpFIQkJoCQlIqCEhJYSEgNQSEopAQkJoCQlAKCAhFISEgBQSEopAQEAICQkAKKAhBISEgJRSEgpJQEBIKQkFLKAgBZaEgJRWEgJJQEAIKQkBJKAoABaGgABUEgIJUVAAKAkABKggABaGoABQEoAJQVAAKAlEBKigABaCoABUUogJQUAQKAFERKioCRaSgCBUQggJQVAQKCEEBKCgGBaSgABUQgwJSUIQKCEEBKCAEBaSgABQQggJQUAAKCEEBKCgERaCgABQQgiJQUACKQEEBKCIERaGgCBQRggJQVASKQkEBKCIARaCICBSVgCJQRASKQgERKCIARaCICBSFoCJQRASKQBERKApCRaAICBSBIiJQBISKQBEQKAJCRKAICBWBIiJQBISKQBEQKAJGRKAICBSBIiBQBISIQBEQKAJEQKAACBGBIiBAAIiAAAEQAAAEQoAAGAAAAiBAAAgAAAEAAAAEAgAAEAAAAgAAAAgEAAAgAAAEAAAAEAgAAAAAAAgAAAAgEAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhAAAgpASElpOSUlN7S01p6T8/r+T0/7/f9/Pzf39//";

const onSphere = (lat: number, lon: number, r: number) =>
  new THREE.Vector3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon));

function landDots() {
  const bits = atob(LAND);
  const turn = Math.PI * (3 - Math.sqrt(5));
  const dots: THREE.Vector3[] = [];
  for (let i = 0; i < POINTS; i++) {
    if (bits.charCodeAt(i >> 3) & (1 << (i & 7))) dots.push(onSphere(Math.asin(1 - (2 * i + 1) / POINTS), i * turn, RADIUS + 0.05));
  }
  return new THREE.Points(new THREE.BufferGeometry().setFromPoints(dots), new THREE.PointsMaterial({ color: 0xb5ebc4, size: 0.55 }));
}

const INDIA = { lat: 0.384, lon: 1.379 }; // 22° N, 79° E
const FACING_INDIA = 0.54 - INDIA.lon; // the camera stands 0.54 rad (31°) to the right

const VIEW_HEIGHT = 71; // how much of the scene the camera sees from top to bottom, in Vanta's units

/**
 * Draws the globe in `el`, in the space above `heading`. `velocity` is read on every frame:
 * faster scrolling turns the globe further.
 */
export function createGlobe(el: HTMLElement, heading: HTMLElement, velocity: () => number) {
  const effect = GLOBE({
    el,
    THREE,
    mouseControls: false,
    touchControls: false,
    backgroundColor: FOREST,
    color: 0x1f6b49,
    points: 8,
    spacing: 18,
    maxDistance: 22,
  });

  // Keep Vanta's globe and moving ground, without its rays and poles.
  effect.linesMesh2.visible = false;
  effect.linesMesh3.visible = false;
  effect.cont2.rotation.x = 0;
  // Vanta's near limit is so close that lines on the globe flicker against its core.
  effect.camera.near = 10;
  effect.camera.far = 1000;
  effect.camera.updateProjectionMatrix();

  effect.onResize = () => {
    const box = el.getBoundingClientRect();
    const space = heading.getBoundingClientRect().top - box.top;
    const unit = VIEW_HEIGHT / box.height;
    const radius = Math.min(box.width * 0.38, space * 0.42);
    effect.cont2.scale.setScalar((radius * unit) / RADIUS);
    effect.cont2.position.set(-40, ((box.height - space) / 2 - 24) * unit * 1.15, 0); // 1.15: the camera looks down at 30°
    effect.renderer.render(effect.scene, effect.camera); // resizing clears the picture, even while paused
  };
  effect.onResize();

  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  marker.position.copy(onSphere(INDIA.lat, INDIA.lon, RADIUS));
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide }));
  ring.position.copy(onSphere(INDIA.lat, INDIA.lon, RADIUS + 0.2));
  ring.lookAt(ring.position.clone().multiplyScalar(2));
  // A solid core hides the far side of the Earth.
  const core = new THREE.Mesh(new THREE.SphereGeometry(RADIUS - 0.7, 48, 32), new THREE.MeshBasicMaterial({ color: FOREST }));
  effect.sphere.add(core, landDots(), marker, ring);

  /** The globe's outline inside `el`, in pixels. */
  const outline = () => {
    const middle = effect.sphere.getWorldPosition(new THREE.Vector3());
    const far = middle.distanceTo(effect.camera.position);
    const real = RADIUS * effect.cont2.scale.x;
    const side = new THREE.Vector3(1, 0, 0).applyQuaternion(effect.camera.quaternion).multiplyScalar(real / Math.sqrt(1 - (real / far) ** 2));
    const edge = middle.clone().add(side).project(effect.camera);
    middle.project(effect.camera);
    return { x: ((middle.x + 1) / 2) * el.clientWidth, y: ((1 - middle.y) / 2) * el.clientHeight, r: ((edge.x - middle.x) / 2) * el.clientWidth };
  };

  let spin = 0;
  const update = effect.onUpdate.bind(effect);
  effect.onUpdate = () => {
    update();
    const seconds = effect.t / 60;
    spin = limit((spin + velocity() * 0.0015) * 0.97); // eases back to India when scrolling stops
    effect.sphere.rotation.y = FACING_INDIA + Math.sin(seconds * 0.25) * 0.45 + spin;
    const pulse = (seconds % 3) / 3;
    ring.scale.setScalar(1 + pulse * 2.2);
    ring.material.opacity = 1 - pulse;
  };

  // The first picture, for a globe that starts paused. Vanta only fills in its background from the second.
  effect.onUpdate();
  effect.renderer.setClearColor(FOREST, 1);
  effect.renderer.render(effect.scene, effect.camera);

  return {
    outline,
    play() {
      cancelAnimationFrame(effect.req);
      effect.prevNow = 0; // do not jump ahead by the time spent paused
      effect.animationLoop();
    },
    pause: () => cancelAnimationFrame(effect.req),
    destroy: () => effect.destroy(),
  };
}

const limit = (n: number) => Math.max(-0.9, Math.min(0.9, n));
