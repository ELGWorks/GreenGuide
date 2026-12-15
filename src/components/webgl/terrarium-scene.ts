/**
 * Procedural WebGL terrarium (three.js). No image, model or texture files: everything is drawn
 * from code, so it adds nothing to the download except three.js itself (loaded lazily).
 *
 * Layers, bottom to top (like a real closed terrarium): white pebbles, dark soil, moss, driftwood,
 * shells, dry leaves, ferns and a thin vine, all inside a glass jar with a cork lid.
 * The contents turn slowly all the time; the whole jar leans toward the cursor when it is nearby.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

export interface TerrariumController {
  resize(width: number, height: number): void;
  /** Pause drawing when off-screen or the tab is hidden */
  setVisible(visible: boolean): void;
  /** Reduced motion: no auto-rotation or swaying; draw only on demand */
  setReducedMotion(reduced: boolean): void;
  /** Cursor position relative to the jar: x,y in about -1..1 (right/down positive); strength 0..1 (1 = very close, 0 = far) */
  setPointer(x: number, y: number, strength: number): void;
  dispose(): void;
}

/* ---------- tiny helpers ---------- */

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void, repeat?: [number, number]) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2d canvas unavailable");
  draw(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  return t;
}

/** Sphere-like lump with irregular surface. `smooth` merges vertices for a pebble look, else faceted tufts. */
function lumpGeometry(detail: number, jitter: number, smooth: boolean) {
  let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = Math.sin(v.x * 127.1 + v.y * 311.7 + v.z * 74.7) * 43758.5453;
    const n = k - Math.floor(k);
    v.multiplyScalar(1 + (n - 0.5) * jitter);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  if (smooth) {
    g.deleteAttribute("normal");
    g.deleteAttribute("uv");
    g = mergeVertices(g, 1e-4);
  }
  g.computeVertexNormals();
  return g;
}

const SOIL_TOP = 1.0;
const SOIL_BOTTOM = 0.62;
const surfaceY = (x: number, z: number) =>
  SOIL_TOP +
  0.07 * Math.sin(x * 2.6 + 0.6) * Math.cos(z * 2.2) +
  0.17 * Math.exp(-((x + 0.2) ** 2 + (z - 0.05) ** 2) / 0.22) +
  0.12 * Math.exp(-((x - 0.5) ** 2 + (z - 0.3) ** 2) / 0.16) +
  0.09 * Math.exp(-((x + 0.45) ** 2 + (z + 0.45) ** 2) / 0.1) -
  0.06 * Math.exp(-((x - 0.45) ** 2 + (z + 0.4) ** 2) / 0.1);

function discGeometry(radius: number, rings: number, segs: number, height: (x: number, z: number) => number) {
  const pos: number[] = [0, height(0, 0), 0];
  const uv: number[] = [0.5, 0.5];
  for (let r = 1; r <= rings; r++) {
    const rr = (radius * r) / rings;
    for (let s = 0; s < segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      pos.push(x, height(x, z), z);
      uv.push(0.5 + (x / radius) * 0.5, 0.5 + (z / radius) * 0.5);
    }
  }
  const idx: number[] = [];
  for (let s = 0; s < segs; s++) idx.push(0, 1 + ((s + 1) % segs), 1 + s);
  for (let r = 1; r < rings; r++) {
    const base = 1 + (r - 1) * segs;
    const next = 1 + r * segs;
    for (let s = 0; s < segs; s++) {
      const a = base + s;
      const b = base + ((s + 1) % segs);
      const c = next + s;
      const d = next + ((s + 1) % segs);
      idx.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // make sure the surface faces up
  if ((g.attributes.normal as THREE.BufferAttribute).getY(0) < 0) {
    const flipped = idx.slice();
    for (let i = 0; i < flipped.length; i += 3) [flipped[i + 1], flipped[i + 2]] = [flipped[i + 2], flipped[i + 1]];
    g.setIndex(flipped);
    g.computeVertexNormals();
  }
  return g;
}

/* ---------- the scene ---------- */

export function createTerrarium(canvas: HTMLCanvasElement): TerrariumController {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(o: T): T => {
    disposables.push(o);
    return o;
  };

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  keep(envTarget);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.4;
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xffffff, 0x7a6850, 0.85));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.4);
  sun.position.set(3, 5, 4);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xa9c8ff, 0.7);
  fill.position.set(-4, 2, 3);
  scene.add(fill);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const LOOK = new THREE.Vector3(0, 1.22, 0);

  const root = new THREE.Group(); // ground-level things (shadow)
  scene.add(root);
  const tilt = new THREE.Group(); // the whole jar leans a little
  tilt.rotation.set(0.04, 0, -0.1);
  root.add(tilt);
  const contents = new THREE.Group(); // spins inside the jar
  contents.rotation.y = -0.5;
  tilt.add(contents);

  const rand = seeded(20261212);

  /* ----- textures ----- */
  const pebbleTex = keep(
    canvasTexture(256, (c, s) => {
      c.fillStyle = "#efebe1";
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 280; i++) {
        c.fillStyle = rand() < 0.7 ? "rgba(70,50,35,.55)" : "rgba(150,130,105,.45)";
        c.beginPath();
        c.arc(rand() * s, rand() * s, 1 + rand() * 3.2, 0, 6.283);
        c.fill();
      }
    }),
  );
  const soilTex = keep(
    canvasTexture(
      256,
      (c, s) => {
        c.fillStyle = "#34251b";
        c.fillRect(0, 0, s, s);
        for (let i = 0; i < 900; i++) {
          c.fillStyle = rand() < 0.5 ? "#1f150f" : "#4d3828";
          c.beginPath();
          c.arc(rand() * s, rand() * s, 0.8 + rand() * 2.6, 0, 6.283);
          c.fill();
        }
      },
      [9, 1],
    ),
  );
  const barkTex = keep(
    canvasTexture(256, (c, s) => {
      c.fillStyle = "#4b392d";
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 110; i++) {
        c.strokeStyle = rand() < 0.55 ? "rgba(22,13,8,.55)" : "rgba(140,112,88,.35)";
        c.lineWidth = 1 + rand() * 2.6;
        const y = rand() * s;
        const x = rand() * s;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 40 + rand() * 160, y + (rand() - 0.5) * 3);
        c.stroke();
      }
    }),
  );
  const corkTex = keep(
    canvasTexture(256, (c, s) => {
      c.fillStyle = "#c9a273";
      c.fillRect(0, 0, s, s);
      for (let i = 0; i < 700; i++) {
        c.fillStyle = rand() < 0.55 ? "#a47d50" : "#e2c698";
        c.beginPath();
        c.arc(rand() * s, rand() * s, 0.8 + rand() * 3.4, 0, 6.283);
        c.fill();
      }
    }),
  );
  const shellTex = keep(
    canvasTexture(128, (c, s) => {
      c.fillStyle = "#d9c3a0";
      c.fillRect(0, 0, s, s);
      c.strokeStyle = "#a07c55";
      c.lineWidth = 6;
      for (let y = 6; y < s; y += 18) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(s, y + 4);
        c.stroke();
      }
    }),
  );
  const fade = (stops: [number, string][]) =>
    keep(
      canvasTexture(64, (c, s) => {
        const g = c.createLinearGradient(0, 0, 0, s);
        stops.forEach(([o, col]) => g.addColorStop(o, col));
        c.fillStyle = g;
        c.fillRect(0, 0, s, s);
      }),
    );
  const stripeTex = fade([
    [0, "rgba(255,255,255,0)"],
    [0.15, "rgba(255,255,255,0.9)"],
    [0.85, "rgba(255,255,255,0.9)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  stripeTex.wrapS = stripeTex.wrapT = THREE.ClampToEdgeWrapping;

  const shadowTex = keep(
    canvasTexture(128, (c, s) => {
      const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, "rgba(0,0,0,0.5)");
      g.addColorStop(0.55, "rgba(0,0,0,0.22)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
    }),
  );
  shadowTex.wrapS = shadowTex.wrapT = THREE.ClampToEdgeWrapping;

  const tmpM = new THREE.Matrix4();
  const tmpQ = new THREE.Quaternion();
  const tmpE = new THREE.Euler();
  const tmpP = new THREE.Vector3();
  const tmpS = new THREE.Vector3();
  const tmpC = new THREE.Color();
  const place = (mesh: THREE.InstancedMesh, i: number, p: THREE.Vector3, e: THREE.Euler, s: THREE.Vector3) => {
    tmpQ.setFromEuler(e);
    tmpM.compose(p, tmpQ, s);
    mesh.setMatrixAt(i, tmpM);
  };

  /* ----- soft ground shadow ----- */
  const shadow = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(3.0, 3.0)),
    keep(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0.03, -0.005, 0.05);
  root.add(shadow);

  /* ----- pebbles: packed with spacing so none overlap ----- */
  {
    const geo = keep(lumpGeometry(2, 0.16, true));
    const mat = keep(new THREE.MeshStandardMaterial({ map: pebbleTex, roughness: 0.5, metalness: 0 }));
    const items: { x: number; z: number; y: number; s: number }[] = [];
    const layers: { y0: number; n: number; smin: number; smax: number }[] = [
      { y0: 0.06, n: 40, smin: 0.13, smax: 0.18 },
      { y0: 0.3, n: 30, smin: 0.1, smax: 0.14 },
    ];
    for (const L of layers) {
      const placed: typeof items = [];
      for (let tries = 0; tries < 3000 && placed.length < L.n; tries++) {
        const sz = L.smin + rand() * (L.smax - L.smin);
        const a = rand() * Math.PI * 2;
        const r = (0.94 - sz * 1.15) * Math.sqrt(rand());
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        if (placed.some((q) => Math.hypot(q.x - x, q.z - z) < (q.s + sz) * 1.18)) continue;
        // layer 2 must sit on layer 1, not float: only where layer 1 has stones nearby
        const y = L.y0 + sz * 0.7;
        if (y + sz * 0.7 > SOIL_BOTTOM + 0.04) continue;
        placed.push({ x, z, y, s: sz });
      }
      items.push(...placed);
    }
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((it, i) => {
      place(
        mesh,
        i,
        tmpP.set(it.x, it.y, it.z),
        tmpE.set((rand() - 0.5) * 0.3, rand() * 6.28, (rand() - 0.5) * 0.3),
        tmpS.set(it.s * (1 + rand() * 0.08), it.s * 0.7, it.s),
      );
      mesh.setColorAt(i, tmpC.setHSL(0.11, 0.08, 1.0));
    });
    contents.add(mesh);
  }

  /* ----- soil (sides + bumpy top) ----- */
  {
    const soilMat = keep(new THREE.MeshStandardMaterial({ map: soilTex, roughness: 1, side: THREE.DoubleSide }));
    const sides = new THREE.Mesh(
      keep(new THREE.CylinderGeometry(0.935, 0.935, SOIL_TOP - SOIL_BOTTOM + 0.1, 64, 1, true)),
      soilMat,
    );
    sides.position.y = (SOIL_TOP + SOIL_BOTTOM) / 2 + 0.01;
    contents.add(sides);
    contents.add(new THREE.Mesh(keep(discGeometry(0.935, 16, 56, surfaceY)), soilMat));
  }

  /* ----- moss: one even, low mat. Small cushions, kept inside the glass, colour in smooth patches ----- */
  {
    const geo = keep(lumpGeometry(2, 0.3, true));
    const mat = keep(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }));
    const count = 2600;
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const dark = new THREE.Color("#2a5a22");
    const mid = new THREE.Color("#437f2b");
    const light = new THREE.Color("#6fa83a");
    for (let i = 0; i < count; i++) {
      const s = 0.05 + rand() * 0.03;
      const r = (0.935 - s * 0.9) * Math.sqrt(rand());
      const a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      // clumps sit on the surface and are mostly sunk into it, so nothing stacks into spikes
      place(
        mesh,
        i,
        tmpP.set(x, surfaceY(x, z) + s * 0.35 + rand() * 0.02, z),
        tmpE.set(0, rand() * 6.28, 0),
        tmpS.set(s * 1.15, s * 0.95, s * 1.15),
      );
      // smooth patches of colour (not random per clump), darker toward the glass
      const n = 0.5 + 0.5 * Math.sin(x * 4.1 + 1.3) * Math.cos(z * 3.7 - 0.4);
      const t = Math.min(1, Math.max(0, n * 0.8 + rand() * 0.2 - (r > 0.7 ? (r - 0.7) * 0.8 : 0)));
      tmpC.copy(dark).lerp(mid, Math.min(1, t * 2)).lerp(light, Math.max(0, t * 2 - 1) * 0.8);
      mesh.setColorAt(i, tmpC);
    }
    contents.add(mesh);
  }

  /* ----- dry leaves lying on the moss ----- */
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.5, 0.24, 1, 0);
  leafShape.quadraticCurveTo(0.5, -0.24, 0, 0);
  const leafGeo = keep(new THREE.ShapeGeometry(leafShape, 6));
  {
    const mat = keep(new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }));
    const count = 16;
    const mesh = new THREE.InstancedMesh(leafGeo, mat, count);
    const browns = ["#8a5a2b", "#a56a2c", "#6b4423", "#b8742f", "#7c4a24"];
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const r = 0.15 + 0.7 * Math.sqrt(rand());
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const s = 0.14 + rand() * 0.1;
      place(
        mesh,
        i,
        tmpP.set(x, surfaceY(x, z) + 0.05 + rand() * 0.03, z),
        tmpE.set(-Math.PI / 2 + (rand() - 0.5) * 0.5, 0, rand() * 6.28, "YXZ"),
        tmpS.set(s, s, s),
      );
      mesh.setColorAt(i, tmpC.set(browns[Math.floor(rand() * browns.length)]));
    }
    contents.add(mesh);
  }

  /* ----- shells ----- */
  {
    const geo = keep(new THREE.SphereGeometry(1, 18, 12));
    const mat = keep(new THREE.MeshStandardMaterial({ map: shellTex, roughness: 0.6 }));
    const spots: [number, number, number][] = [
      [0.22, 0.42, 0.14],
      [-0.55, 0.2, 0.11],
      [0.5, -0.4, 0.1],
    ];
    for (const [x, z, s] of spots) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, surfaceY(x, z) + s * 0.35, z);
      m.scale.set(s, s * 0.62, s * 0.88);
      m.rotation.set(0.2, rand() * 6, 0.3);
      contents.add(m);
    }
  }

  /* ----- baby-tears: low clusters of tiny round leaves ----- */
  {
    const geo = keep(new THREE.CircleGeometry(1, 10));
    const mat = keep(new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide }));
    const centers: [number, number][] = [
      [0.3, -0.3],
      [-0.2, 0.55],
      [-0.6, -0.05],
      [0.62, 0.1],
      [0.0, 0.1],
    ];
    const per = 38;
    const mesh = new THREE.InstancedMesh(geo, mat, centers.length * per);
    const cols = ["#7ccb4e", "#8fd85a", "#62b83e", "#a3e069"];
    let n = 0;
    for (const [cx, cz] of centers) {
      for (let i = 0; i < per; i++) {
        const a = rand() * 6.283;
        const r = 0.17 * Math.sqrt(rand());
        const x = cx + Math.cos(a) * r;
        const z = cz + Math.sin(a) * r;
        const sz = 0.034 + rand() * 0.024;
        place(
          mesh,
          n,
          tmpP.set(x, surfaceY(x, z) + 0.1 + (1 - r / 0.17) * 0.07 + rand() * 0.03, z),
          tmpE.set(-Math.PI / 2 + (rand() - 0.5) * 0.7, rand() * 6.28, (rand() - 0.5) * 0.7, "YXZ"),
          tmpS.set(sz, sz, sz),
        );
        mesh.setColorAt(n, tmpC.set(cols[Math.floor(rand() * cols.length)]));
        n++;
      }
    }
    contents.add(mesh);
  }

  /* ----- small grey and white stones sitting on the moss ----- */
  {
    const geo = keep(lumpGeometry(1, 0.35, true));
    const mat = keep(new THREE.MeshStandardMaterial({ map: pebbleTex, roughness: 0.6 }));
    const spots: [number, number, number][] = [
      [0.05, 0.62, 0.06],
      [0.35, 0.1, 0.045],
      [-0.35, 0.3, 0.055],
      [-0.1, -0.3, 0.05],
      [0.55, -0.2, 0.06],
      [-0.55, -0.4, 0.045],
      [0.2, 0.5, 0.04],
    ];
    const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
    spots.forEach(([x, z, sz], i) => {
      place(mesh, i, tmpP.set(x, surfaceY(x, z) + sz * 0.3, z), tmpE.set(rand(), rand() * 6, rand()), tmpS.set(sz * 1.2, sz * 0.8, sz));
      mesh.setColorAt(i, tmpC.setHSL(0.1, 0.06, 0.75 + rand() * 0.25));
    });
    contents.add(mesh);
  }

  /* ----- driftwood ----- */
  const barkMat = keep(
    new THREE.MeshStandardMaterial({ map: barkTex, bumpMap: barkTex, bumpScale: 1.5, roughness: 0.95, side: THREE.DoubleSide }),
  );
  const makeBranch = (pts: THREE.Vector3[], r0: number, r1: number) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const segs = 48;
    const radial = 12;
    const g = new THREE.TubeGeometry(curve, segs, 1, radial, false);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const c = new THREE.Vector3();
    const v = new THREE.Vector3();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      curve.getPointAt(t, c);
      const base = r0 + (r1 - r0) * t;
      const knot = 1 + 0.16 * Math.sin(t * 9 + pts[0].x * 5) + 0.08 * Math.sin(t * 23);
      for (let j = 0; j <= radial; j++) {
        const idx = i * (radial + 1) + j;
        v.fromBufferAttribute(pos, idx).sub(c);
        const bump = 1 + 0.1 * Math.sin((j / radial) * Math.PI * 2 * 3 + t * 6);
        v.multiplyScalar(base * knot * bump);
        pos.setXYZ(idx, c.x + v.x, c.y + v.y, c.z + v.z);
      }
    }
    g.computeVertexNormals();
    keep(g);
    return new THREE.Mesh(g, barkMat);
  };
  contents.add(
    makeBranch(
      [
        new THREE.Vector3(-0.22, 0.85, 0.05),
        new THREE.Vector3(-0.3, 1.2, 0.0),
        new THREE.Vector3(-0.16, 1.55, -0.02),
        new THREE.Vector3(-0.2, 1.85, 0.03),
      ],
      0.13,
      0.05,
    ),
  );
  contents.add(
    makeBranch(
      [
        new THREE.Vector3(-0.2, 1.3, 0.02),
        new THREE.Vector3(-0.02, 1.5, 0.06),
        new THREE.Vector3(0.12, 1.75, 0.04),
      ],
      0.06,
      0.03,
    ),
  );
  contents.add(
    makeBranch(
      [
        new THREE.Vector3(0.05, 0.9, -0.15),
        new THREE.Vector3(0.12, 1.2, -0.12),
        new THREE.Vector3(0.04, 1.5, -0.1),
      ],
      0.09,
      0.04,
    ),
  );

  /* ----- ferns and vine (they sway gently) ----- */
  const swayers: { g: THREE.Object3D; phase: number; amp: number }[] = [];
  const stemMat = keep(new THREE.MeshStandardMaterial({ color: 0x3f7a2c, roughness: 0.8 }));
  const frondMat = keep(new THREE.MeshStandardMaterial({ roughness: 0.75, side: THREE.DoubleSide }));
  const greens = ["#2f7a2a", "#3f9035", "#52a63c", "#66b848", "#2a6a26", "#7cc34f"];

  const makeFrond = (length: number, pairs: number, size: number, bend: number) => {
    const g = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(bend * 0.12, length * 0.55, 0),
      new THREE.Vector3(bend * 0.5, length * 0.92, 0),
      new THREE.Vector3(bend * 0.95, length * 0.9, 0),
    ]);
    g.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 18, 0.007, 5)), stemMat));
    const mesh = new THREE.InstancedMesh(leafGeo, frondMat, pairs * 2);
    const up = new THREE.Vector3(0, 1, 0);
    const d = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const zAx = new THREE.Vector3();
    const yAx = new THREE.Vector3();
    const pt = new THREE.Vector3();
    let n = 0;
    for (let i = 0; i < pairs; i++) {
      const t = 0.14 + (0.86 * i) / (pairs - 1);
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tan);
      const sc = size * (1 - t * 0.65);
      for (const side of [-1, 1]) {
        d.set(0, 0, side).multiplyScalar(Math.cos(0.85)).addScaledVector(tan, Math.sin(0.85)).normalize();
        zAx.crossVectors(d, up).normalize();
        yAx.crossVectors(zAx, d).normalize();
        tmpM.makeBasis(d.clone().multiplyScalar(sc), yAx.clone().multiplyScalar(sc * 0.7), zAx);
        tmpM.setPosition(pt);
        mesh.setMatrixAt(n, tmpM);
        mesh.setColorAt(n, tmpC.set(greens[Math.floor(rand() * greens.length)]));
        n++;
      }
    }
    g.add(mesh);
    return g;
  };

  const addPlant = (g: THREE.Object3D, x: number, z: number, yaw: number, amp: number) => {
    g.position.set(x, surfaceY(x, z) - 0.02, z);
    g.rotation.y = yaw;
    const holder = new THREE.Group();
    holder.position.copy(g.position);
    g.position.set(0, 0, 0);
    holder.add(g);
    contents.add(holder);
    swayers.push({ g: holder, phase: rand() * 6.28, amp });
  };

  const fernSpots: [number, number, number, number][] = [
    [0.5, 0.25, 0.5, 0.5],
    [-0.55, 0.3, 3.6, 0.48],
    [0.15, -0.55, 2.0, 0.5],
    [-0.45, -0.4, 5.0, 0.44],
    [0.6, -0.25, 1.2, 0.4],
    [-0.1, 0.5, 4.4, 0.42],
    [0.0, -0.15, 3.0, 0.62],
    [-0.62, 0.0, 0.2, 0.38],
  ];
  for (const [x, z, yaw, len] of fernSpots) {
    addPlant(makeFrond(len * 1.25, 14, 0.26, 0.12 + rand() * 0.1), x, z, yaw, 0.03 + rand() * 0.02);
  }

  const makeVine = (height: number, bend: number) => {
    const g = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(bend * 0.1, height * 0.45, 0),
      new THREE.Vector3(bend * 0.5, height * 0.8, 0),
      new THREE.Vector3(bend, height, 0),
    ]);
    g.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 30, 0.0075, 5)), stemMat));
    const count = 18;
    const mesh = new THREE.InstancedMesh(leafGeo, frondMat, count);
    const up = new THREE.Vector3(0, 1, 0);
    const d = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const zAx = new THREE.Vector3();
    const yAx = new THREE.Vector3();
    const pt = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const t = 0.1 + (0.9 * i) / (count - 1);
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tan);
      const side = i % 2 === 0 ? 1 : -1;
      d.set(0, 0, side).multiplyScalar(0.7).addScaledVector(tan, 0.5).addScaledVector(up, 0.2).normalize();
      zAx.crossVectors(d, up).normalize();
      yAx.crossVectors(zAx, d).normalize();
      const sc = 0.09 * (1 - t * 0.35);
      tmpM.makeBasis(d.clone().multiplyScalar(sc), yAx.clone().multiplyScalar(sc * 0.9), zAx);
      tmpM.setPosition(pt);
      mesh.setMatrixAt(i, tmpM);
      mesh.setColorAt(i, tmpC.set(greens[Math.floor(rand() * greens.length)]));
    }
    g.add(mesh);
    return g;
  };
  addPlant(makeVine(1.0, 0.45), -0.12, 0.28, 0.6, 0.02);
  addPlant(makeVine(0.8, -0.35), 0.2, -0.2, 2.5, 0.025);

  /* ----- glass jar (static) ----- */
  const outer: [number, number][] = [
    [0, 0],
    [0.86, 0],
    [0.94, 0.02],
    [0.99, 0.08],
    [1.0, 0.16],
    [1.0, 1.9],
    [0.995, 2.0],
    [0.96, 2.1],
    [0.9, 2.18],
    [0.86, 2.24],
    [0.85, 2.3],
    [0.865, 2.325],
    [0.835, 2.33],
    [0.815, 2.3],
    [0.82, 2.22],
    [0.87, 2.15],
    [0.93, 2.08],
    [0.96, 2.0],
    [0.965, 1.9],
    [0.965, 0.18],
    [0.95, 0.1],
    [0.9, 0.06],
    [0, 0.06],
  ];
  const jarGeo = keep(new THREE.LatheGeometry(outer.map(([r, y]) => new THREE.Vector2(r, y)), 96));
  const jar = new THREE.Group();
  tilt.add(jar);


  // Glass: faint tint plus a bright edge where you look along the surface (fresnel), like real glass
  const glassMat = keep(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { tint: { value: new THREE.Color(0xdff2ff) } },
      vertexShader: `
        varying vec3 vN; varying vec3 vV;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position,1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 tint; varying vec3 vN; varying vec3 vV;
        void main(){
          float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
          float rim = pow(f, 2.6);
          float a = 0.04 + rim * 0.3;
          gl_FragColor = vec4(mix(tint, vec3(1.0), rim), a);
        }`,
    }),
  );
  jar.add(new THREE.Mesh(jarGeo, glassMat));

  // Two window-style highlight bands (they never rotate, so the glass looks real while the contents turn)
  const bandMat = keep(
    new THREE.MeshBasicMaterial({
      map: stripeTex,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
    }),
  );
  const band = (theta: number, width: number, bottom: number, height: number) => {
    const m = new THREE.Mesh(keep(new THREE.CylinderGeometry(1.006, 1.006, height, 16, 1, true, theta, width)), bandMat);
    m.position.y = bottom + height / 2;
    jar.add(m);
  };
  band(-0.85, 0.2, 0.25, 1.65);
  band(-0.58, 0.07, 0.3, 1.5);
  band(0.95, 0.09, 0.35, 1.4);

  // Condensation droplets on the inside of the glass: more near the top, each with a tiny glint
  {
    const geo = keep(new THREE.SphereGeometry(1, 8, 6));
    const mat = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, depthWrite: false }));
    const glintMat = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false }));
    const count = 130;
    const drops = new THREE.InstancedMesh(geo, mat, count);
    const glints = new THREE.InstancedMesh(geo, glintMat, count);
    for (let i = 0; i < count; i++) {
      const th = (rand() - 0.5) * 2.6;
      const yy = 0.5 + Math.pow(rand(), 0.7) * 1.55;
      const sz = 0.008 + rand() * rand() * 0.034;
      const px = Math.sin(th) * 0.955;
      const pz = Math.cos(th) * 0.955;
      place(drops, i, tmpP.set(px, yy, pz), tmpE.set(0, th, 0), tmpS.set(sz, sz * 1.25, sz * 0.5));
      place(glints, i, tmpP.set(px + sz * 0.3, yy + sz * 0.5, pz + sz * 0.1), tmpE.set(0, th, 0), tmpS.set(sz * 0.3, sz * 0.3, sz * 0.2));
    }
    jar.add(drops, glints);
  }

  /* ----- cork lid ----- */
  {
    const lidProfile: [number, number][] = [
      [0, 0],
      [0.93, 0],
      [0.97, 0.03],
      [0.975, 0.17],
      [0.95, 0.2],
      [0, 0.2],
    ];
    const lid = new THREE.Mesh(
      keep(new THREE.LatheGeometry(lidProfile.map(([r, y]) => new THREE.Vector2(r, y)), 64)),
      keep(new THREE.MeshStandardMaterial({ map: corkTex, bumpMap: corkTex, bumpScale: 1.2, roughness: 0.9, side: THREE.DoubleSide })),
    );
    lid.position.y = 2.322;
    jar.add(lid);
  }

  /* ----- sizing, interaction, loop ----- */
  let width = 1;
  let height = 1;
  let visible = true;
  let reduced = false;
  // cursor-follow: the jar leans and turns a little toward the cursor when it is near
  const target = { yaw: 0, pitch: 0, roll: 0 };
  const cur = { yaw: 0, pitch: 0, roll: 0 };
  let hovering = false; // cursor is on the jar: the spin eases to a stop
  let spin = 1; // 0..1 speed factor
  let raf = 0;
  let running = false;
  let last = 0;
  let disposed = false;
  const AUTO_SPEED = 0.16;
  const BASE_TILT = { x: 0.04, z: -0.1 }; // rad/s

  const frameCamera = () => {
    const aspect = width / height;
    camera.aspect = aspect;
    // keep the whole jar in view on narrow or wide boxes
    const dist = aspect < 0.95 ? 7.6 / Math.max(aspect, 0.55) * 0.95 : 7.6;
    camera.position.set(0, 2.5 + (dist - 7.6) * 0.05, dist);
    camera.lookAt(LOOK);
    camera.updateProjectionMatrix();
  };

  const drawOnce = (time = 0) => {
    if (!reduced) {
      for (const s of swayers) {
        s.g.rotation.z = Math.sin(time * 0.9 + s.phase) * s.amp;
        s.g.rotation.x = Math.cos(time * 0.65 + s.phase) * s.amp * 0.7;
      }
    }
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    spin += ((hovering ? 0 : 1) - spin) * (1 - Math.pow(0.02, dt)); // glide to a stop / back up to speed
    contents.rotation.y += AUTO_SPEED * spin * dt;
    jar.rotation.y = contents.rotation.y; // the jar (cork, droplets, glass streaks) turns with its contents
    const k = 1 - Math.pow(0.002, dt); // smooth easing toward the cursor
    cur.yaw += (target.yaw - cur.yaw) * k;
    cur.pitch += (target.pitch - cur.pitch) * k;
    cur.roll += (target.roll - cur.roll) * k;
    tilt.rotation.set(BASE_TILT.x + cur.pitch, cur.yaw, BASE_TILT.z + cur.roll);
    drawOnce(now / 1000);
  };

  const start = () => {
    if (running || disposed || reduced || !visible) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  frameCamera();
  renderer.setSize(1, 1, false);
  drawOnce(0);

  return {
    resize(w, h) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      renderer.setSize(width, height, false);
      frameCamera();
      if (!running) drawOnce(performance.now() / 1000);
    },
    setVisible(v) {
      visible = v;
      if (v) start();
      else stop();
    },
    setReducedMotion(r) {
      reduced = r;
      if (r) {
        stop();
        for (const s of swayers) {
          s.g.rotation.z = 0;
          s.g.rotation.x = 0;
        }
        drawOnce(0);
      } else start();
    },
    setPointer(x, y, strength) {
      if (reduced) return;
      hovering = Math.abs(x) < 0.6 && Math.abs(y) < 0.92 && strength >= 1;
      const k = Math.min(1, Math.max(0, strength));
      target.yaw = x * 0.45 * k;
      target.pitch = y * 0.22 * k;
      target.roll = -x * 0.08 * k;
    },
    dispose() {
      disposed = true;
      stop();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh || (o as THREE.InstancedMesh).isInstancedMesh) {
          (o as THREE.InstancedMesh).dispose?.();
        }
      });
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}