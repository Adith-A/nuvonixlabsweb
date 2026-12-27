// Procedural grass hills, drawn with WebGL. Every blade is a small ribbon bent
// in the vertex shader, so wind and the cursor cost almost nothing per frame.
// No images or video: colours come from the Nuvonix logo.

const VERT = `
attribute vec4 aRoot;   // x, y, height, width (canvas heights)
attribute vec4 aBlade;  // t along blade, side, random, floor = distance below ridge (%), fraction = hill
uniform float uAspect, uTime, uWind, uSway;
uniform vec2 uPointer;
varying float vT, vRand, vHill, vLean, vY, vDown;
void main() {
  float t = aBlade.x, h = aRoot.z, r = aBlade.z;
  float nx = aRoot.x / uAspect;
  // The gust front follows uWind: grass behind it leans right, ahead of it left.
  float s = smoothstep(0.0, 1.0, uWind * 1.7 - nx * 0.9 + 0.12 * sin(aRoot.x * 5.0 + aRoot.y * 9.0));
  float lean = mix(-0.42, 0.78, s);
  lean += uSway * (0.10 * sin(uTime * 1.5 + aRoot.x * 4.0 + r * 2.5) + 0.06 * sin(uTime * 2.7 + aRoot.x * 11.0 + r * 6.0));
  lean += (r - 0.5) * 0.55;
  vec2 d = aRoot.xy - uPointer;
  float push = exp(-dot(d, d) * 26.0);
  lean += push * sign(d.x + 0.0001) * 0.9;
  float bend = lean * t * t;
  vec2 p = aRoot.xy + vec2(bend * h, t * h * (1.0 - 0.30 * lean * lean * t));
  float seed = step(0.86, r);
  float w = aRoot.w * mix(1.0 - 0.75 * t, 0.55 + 1.15 * smoothstep(0.55, 0.82, t), seed * step(0.5, t)) * (1.0 - step(0.999, t));
  p.x += aBlade.y * w;
  vT = t; vRand = r; vHill = fract(aBlade.w) / 0.9; vDown = floor(aBlade.w) / 100.0; vLean = lean; vY = aRoot.y;
  gl_Position = vec4(p.x / uAspect * 2.0 - 1.0, p.y * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying float vT, vRand, vHill, vLean, vY, vDown;
void main() {
  vec3 deep = mix(vec3(0.012, 0.20, 0.17), vec3(0.02, 0.30, 0.20), vRand);
  vec3 mid = mix(vec3(0.07, 0.50, 0.24), vec3(0.27, 0.66, 0.16), vRand);
  vec3 lime = vec3(0.72, 0.89, 0.18);
  vec3 cyan = vec3(0.45, 0.86, 1.0);
  vec3 c = mix(deep, mid, smoothstep(0.0, 0.65, vT));
  c = mix(c, lime, smoothstep(0.45, 1.0, vT) * (0.30 + 0.35 * clamp(vLean, 0.0, 1.0)));
  c = mix(c, mix(cyan, vec3(1.0), 0.25), step(0.86, vRand) * smoothstep(0.52, 0.85, vT) * mix(0.95, 0.35, vDown));
  c = mix(c, vec3(0.04, 0.42, 0.72), (1.0 - vHill) * 0.42);   // distance haze
  c *= mix(1.16, 0.50, smoothstep(0.0, 0.95, vDown));          // lit ridges, shaded hollows
  c *= 0.45 + 0.55 * smoothstep(-0.05, 0.40, vY);              // darker foreground
  gl_FragColor = vec4(min(c * 1.14, 1.0), 1.0);
}`;

export type Hill = { ridge: (x: number) => number; depth: number; blade: number; count: number };

export const HERO_HILLS: Hill[] = [
  { ridge: (x) => 0.46 + 0.15 * Math.cos((x - 1.0) * 5.0) + 0.012 * Math.sin(x * 15), depth: 0.30, blade: 0.085, count: 4200 },
  { ridge: (x) => 0.36 + 0.19 * Math.cos(x * 4.6 + 0.1) - 0.02 * Math.sin(x * 9), depth: 0.34, blade: 0.115, count: 4000 },
  { ridge: (x) => 0.22 + 0.15 * Math.sin(x * 4.4 + 4.3), depth: 0.40, blade: 0.165, count: 3400 },
];

// Lower, flatter hills for the footer, so the name behind them stays readable.
export const FOOT_HILLS: Hill[] = [
  { ridge: (x) => 0.38 + 0.045 * Math.sin(x * 5 + 0.9), depth: 0.24, blade: 0.085, count: 3600 },
  { ridge: (x) => 0.30 + 0.06 * Math.cos(x * 4.4 + 0.3), depth: 0.30, blade: 0.115, count: 3600 },
  { ridge: (x) => 0.19 + 0.07 * Math.sin(x * 4.4 + 4.3), depth: 0.36, blade: 0.165, count: 3000 },
];

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildMesh(aspect: number, hills: Hill[], density: number) {
  const v: number[] = [];
  const idx: number[] = [];
  const rand = rng(7);
  const T = [0, 0.35, 0.68, 0.86];
  hills.forEach((hill, hi) => {
    const shade = hills.length > 1 ? hi / (hills.length - 1) : 1;
    // Solid ground under the blades, so nothing shows through.
    const cols = 48;
    const g = v.length / 8;
    for (let i = 0; i <= cols; i++) {
      const x = (i / cols) * aspect;
      const n = i / cols;
      v.push(x, hill.ridge(n), 0, 0, 0, 0, 0.3, 20 + shade * 0.9, x, -0.1, 0, 0, 0, 0, 0.3, 95 + shade * 0.9);
      if (i < cols) idx.push(g + i * 2, g + i * 2 + 1, g + i * 2 + 2, g + i * 2 + 1, g + i * 2 + 3, g + i * 2 + 2);
    }
    const n = Math.round(hill.count * aspect * density);
    for (let i = 0; i < n; i++) {
      const d = i / n; // back to front
      const x = (rand() * 1.12 - 0.06) * aspect;
      const y = hill.ridge(x / aspect) + 0.004 - d * hill.depth;
      const h = hill.blade * (0.55 + 0.65 * rand()) * (0.75 + 0.5 * d);
      const w = hill.blade * 0.0125 * (0.7 + 0.7 * rand()) / Math.sqrt(density);
      const r = rand();
      const b = v.length / 8;
      const tag = Math.floor(d * 99) + shade * 0.9;
      T.forEach((t) => v.push(x, y, h, w, t, -1, r, tag, x, y, h, w, t, 1, r, tag));
      v.push(x, y, h, w, 1, 0, r, tag);
      for (let s = 0; s < 3; s++) idx.push(b + s * 2, b + s * 2 + 1, b + s * 2 + 2, b + s * 2 + 1, b + s * 2 + 3, b + s * 2 + 2);
      idx.push(b + 6, b + 7, b + 8);
    }
  });
  return { v: new Float32Array(v), idx: new Uint32Array(idx) };
}

export type GrassFrame = { time: number; wind: number; sway: number; px: number; py: number };

export function createGrass(canvas: HTMLCanvasElement, hills: Hill[] = HERO_HILLS) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false });
  if (!gl || !gl.getExtension('OES_element_index_uint')) return null;
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const vb = gl.createBuffer();
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  ['aRoot', 'aBlade'].forEach((name, i) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 32, i * 16);
  });
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const loc = { aspect: u('uAspect'), time: u('uTime'), wind: u('uWind'), sway: u('uSway'), pointer: u('uPointer') };
  let count = 0;
  let aspect = 1;

  return {
    resize(cssW: number, cssH: number, dpr: number) {
      const w = Math.max(1, Math.round(cssW * dpr));
      const h = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width === w && canvas.height === h && count) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      aspect = w / h;
      const m = buildMesh(aspect, hills, cssW < 700 ? 0.8 : 1);
      gl.bufferData(gl.ARRAY_BUFFER, m.v, gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.STATIC_DRAW);
      count = m.idx.length;
    },
    draw(f: GrassFrame) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(loc.aspect, aspect);
      gl.uniform1f(loc.time, f.time);
      gl.uniform1f(loc.wind, f.wind);
      gl.uniform1f(loc.sway, f.sway);
      gl.uniform2f(loc.pointer, f.px * aspect, f.py);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
    },
    destroy() {
      gl.deleteBuffer(vb);
      gl.deleteBuffer(ib);
      gl.deleteProgram(prog);
    },
  };
}
