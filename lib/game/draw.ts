/* ============================================================
   Arcade portfolio — pixel drawing
   Sprites are based on Elpidio's memoji: tight curls on top,
   full beard, AirPods. Rooms are drawn on a 480×180 world.
   ============================================================ */
import type { EgoId } from '@/data/game';

export const OUT = '#120810';
export const SK = '#a86c56', SKS = '#8c543f', HAIR = '#161013', HAIR2 = '#33262b', FADE = '#5c4038', LIP = '#c98b7c';

type Ctx = CanvasRenderingContext2D;
let X: Ctx;
export const use = (c: Ctx) => { X = c; };
export const r = (x: number, y: number, w: number, h: number, c: string) => {
  X.fillStyle = c; X.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
const bx = (x: number, y: number, w: number, h: number, c: string, o = OUT) => { r(x - 1, y - 1, w + 2, h + 2, o); r(x, y, w, h, c); };
let sd = 7;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const seed = (n: number) => { sd = n; };
const ln = (ax: number, ay: number, bx2: number, by: number, c: string) => {
  let x0 = Math.round(ax), y0 = Math.round(ay); const x1 = Math.round(bx2), y1 = Math.round(by);
  X.fillStyle = c;
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let e = dx + dy;
  for (let n = 0; n < 600; n++) {
    X.fillRect(x0, y0, 1, 1);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * e;
    if (e2 >= dy) { e += dy; x0 += sx; }
    if (e2 <= dx) { e += dx; y0 += sy; }
  }
};
export const glow = (x: number, y: number, rad: number, col: string) => {
  const g = X.createRadialGradient(x, y, 0, x, y, rad);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  X.fillStyle = g; X.fillRect(x - rad, y - rad, rad * 2, rad * 2);
};
const pt = (i: number, s: number) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };

/* ---------------- SPRITES ---------------- */
type Painter = (x: number, y: number, w: number, h: number, c: string) => void;
const LOOK: Record<EgoId, { T: string; Ts: string; Pn: string; extra: (R: Painter) => void }> = {
  pixel: { T: '#35a493', Ts: '#1f6f66', Pn: '#3b3f6b', extra: R => {
    R(4, 0, 8, 1, '#1c1c24'); R(3, 1, 1, 2, '#1c1c24'); R(12, 1, 1, 2, '#1c1c24');
    R(2, 5, 2, 4, '#f2b84b'); R(12, 5, 2, 4, '#f2b84b');
    R(6, 13, 1, 2, '#ece6d6'); R(9, 13, 1, 2, '#ece6d6');
    R(4, 15, 8, 3, '#b9bdc9'); R(5, 15, 6, 1, '#9ff2e6'); R(4, 17, 8, 1, '#8a8e9a');
  } },
  helix: { T: '#ece6d6', Ts: '#c4bca8', Pn: '#2d2a40', extra: R => {
    R(6, 12, 4, 6, '#7b5ea7'); R(7, 12, 2, 1, '#ece6d6');
    R(3, 3, 10, 1, '#3a2a2a'); R(4, 3, 3, 1, '#7fd3ff'); R(9, 3, 3, 1, '#7fd3ff');
    R(13, 15, 1, 2, '#d8f2ee'); R(12, 17, 3, 3, '#6fe39a'); R(12, 17, 3, 1, '#b4f5cb');
  } },
  cipher: { T: '#2e2e40', Ts: '#1c1c28', Pn: '#18181f', extra: R => {
    R(4, -1, 8, 3, '#d8323c'); R(10, -1, 2, 3, '#a3222b'); R(4, 1, 8, 1, '#4a0d16'); R(2, 2, 12, 1, '#d8323c');
    R(5, 6, 6, 1, '#111'); R(6, 6, 1, 1, '#5dff9d'); R(9, 6, 1, 1, '#5dff9d');
    R(12, 16, 3, 3, '#111'); R(13, 17, 1, 1, '#5dff9d');
  } },
  elpidio: { T: '#f2b84b', Ts: '#c98d2c', Pn: '#3f5a8a', extra: R => {
    R(4, 3, 8, 1, '#e5484d');
    R(14, 18, 2, 1, '#6b4a2b'); R(15, 16, 3, 3, '#3a3a40'); R(15, 16, 3, 1, '#5a5a62');
  } },
};

export function sprite(id: EgoId, step: boolean): HTMLCanvasElement {
  const W = 20, H = 26;
  const g: (string | null)[][] = Array.from({ length: H }, () => Array(W).fill(null));
  const R: Painter = (x, y, w, h, c) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const a = x + i + 2, b = y + j + 2;
      if (a >= 0 && a < W && b >= 0 && b < H) g[b][a] = c;
    }
  };
  const L = LOOK[id];
  // legs
  if (step) { R(5, 18, 2, 2, L.Pn); R(9, 18, 2, 3, L.Pn); R(4, 20, 3, 1, '#241318'); R(9, 21, 3, 1, '#241318'); }
  else { R(5, 18, 2, 3, L.Pn); R(9, 18, 2, 3, L.Pn); R(4, 21, 3, 1, '#241318'); R(9, 21, 3, 1, '#241318'); }
  // body
  R(4, 11, 8, 7, L.T); R(11, 11, 1, 7, L.Ts); R(4, 17, 8, 1, L.Ts);
  R(2, 11, 2, 6, L.T); R(12, 11, 2, 6, L.T); R(13, 11, 1, 6, L.Ts); R(2, 17, 2, 1, SK); R(12, 17, 2, 1, SK);
  // head: face, ears, AirPods
  R(4, 3, 8, 7, SK); R(11, 4, 1, 5, SKS); R(3, 5, 1, 2, SK); R(12, 5, 1, 2, SK);
  // hair: tall curly top, faded sides (no earrings)
  R(5, -1, 1, 1, HAIR); R(7, -1, 2, 1, HAIR); R(10, -1, 1, 1, HAIR);
  R(4, 0, 8, 3, HAIR); R(3, 1, 1, 1, HAIR); R(12, 1, 1, 1, HAIR);
  R(5, 0, 1, 1, HAIR2); R(9, 0, 1, 1, HAIR2); R(7, 1, 1, 1, HAIR2); R(10, 1, 1, 1, HAIR2); R(4, 1, 1, 1, HAIR2); R(6, 2, 1, 1, HAIR2); R(9, 2, 1, 1, HAIR2);
  R(3, 2, 1, 3, FADE); R(12, 2, 1, 3, FADE); R(4, 3, 1, 1, FADE); R(11, 3, 1, 1, FADE);
  // brows, eyes
  R(5, 4, 2, 1, HAIR); R(9, 4, 2, 1, HAIR); R(6, 5, 1, 1, OUT); R(9, 5, 1, 1, OUT);
  // full beard with mouth
  R(4, 7, 1, 2, HAIR); R(11, 7, 1, 2, HAIR); R(5, 8, 6, 1, HAIR); R(4, 9, 8, 1, HAIR); R(5, 10, 6, 1, HAIR);
  R(7, 9, 2, 1, LIP);
  R(7, 10, 2, 1, SKS); // neck peeks through
  L.extra(R);
  const o = g.map(row => row.slice());
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
    if (!g[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b] && g[y + b][x + a])) o[y][x] = OUT;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  o.forEach((row, y) => row.forEach((col, x) => { if (col) { c.fillStyle = col; c.fillRect(x, y, 1, 1); } }));
  return cv;
}

/* Accessories drawn over the pixelated memoji (64×72 canvas). */
export function accessory(c: Ctx, id: EgoId) {
  use(c);
  if (id === 'pixel') {
    r(15, 8, 34, 3, '#1c1c24'); r(11, 10, 5, 4, '#1c1c24'); r(48, 10, 5, 4, '#1c1c24');
    r(9, 13, 4, 26, '#1c1c24'); r(51, 13, 4, 26, '#1c1c24');
    bx(5, 38, 9, 13, '#f2b84b'); bx(50, 38, 9, 13, '#f2b84b'); r(6, 39, 2, 11, '#ffd98a'); r(51, 39, 2, 11, '#ffd98a');
  }
  if (id === 'helix') {
    r(9, 28, 46, 3, '#3a2a2a');
    bx(17, 24, 12, 9, '#7fd3ff'); bx(35, 24, 12, 9, '#7fd3ff'); r(29, 27, 6, 2, '#3a2a2a');
    r(19, 25, 3, 2, '#e6f7ff'); r(37, 25, 3, 2, '#e6f7ff');
  }
  if (id === 'cipher') {
    bx(15, 4, 34, 13, '#d8323c'); r(41, 4, 8, 13, '#a3222b'); r(27, 4, 10, 2, '#a3222b');
    r(15, 14, 34, 3, '#4a0d16'); bx(6, 18, 52, 3, '#d8323c'); r(6, 18, 52, 1, '#ff6b74');
    r(17, 39, 13, 6, '#0e0e12'); r(34, 39, 13, 6, '#0e0e12'); r(30, 40, 4, 2, '#0e0e12');
    r(19, 40, 3, 1, '#5dff9d'); r(36, 40, 3, 1, '#5dff9d');
  }
  if (id === 'elpidio') {
    r(11, 26, 42, 5, '#e5484d'); r(11, 28, 42, 1, '#ffffff');
  }
}

/* ---------------- KIT ---------------- */
function walls(W: number, a: string, b: string, trim: string, st = 16) { r(0, 0, W, 130, a); for (let x = 0; x < W; x += st) r(x, 6, 2, 120, b); r(0, 0, W, 6, trim); r(0, 126, W, 4, trim); }
function wood(W: number, a: string, b: string) {
  r(0, 130, W, 50, a); const rows = [130, 140, 152, 166, 180];
  for (let k = 0; k < 4; k++) { if (k) r(0, rows[k], W, 1, b); for (let x = (k * 17) % 37; x < W; x += 37) r(x, rows[k], 1, rows[k + 1] - rows[k], b); }
}
function door(x: number, c: string, c2: string) { bx(x, 58, 28, 70, c); r(x + 3, 62, 22, 28, c2); r(x + 3, 94, 22, 30, c2); r(x + 22, 92, 3, 3, '#f2b84b'); }
function win(x: number, y: number, w: number, h: number, s1: string, s2: string, fr: string) {
  bx(x, y, w, h, fr); const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, s1); g.addColorStop(1, s2); X.fillStyle = g; X.fillRect(x + 3, y + 3, w - 6, h - 6);
}
function bars(x: number, y: number, w: number, h: number, fr: string) { r(x + w / 2 - 1, y, 2, h, fr); r(x, y + h / 2 - 1, w, 2, fr); r(x - 3, y + h, w + 6, 3, fr); }
function bed(x: number, w: number, wd: string, sh: string, bl: string, pl: string) {
  bx(x, 104, 6, 62, wd); bx(x + w - 6, 122, 6, 44, wd); r(x + 8, 148, 3, 18, wd); r(x + w - 11, 148, 3, 18, wd);
  bx(x + 6, 140, w - 12, 8, wd); bx(x + 6, 130, w - 12, 10, sh); bx(x + 26, 127, w - 32, 14, bl); r(x + 26, 127, w - 32, 2, 'rgba(255,255,255,.22)'); bx(x + 9, 124, 15, 7, pl);
}
function desk(x: number, w: number, a: string, b: string) { bx(x, 120, w, 5, a); bx(x + 3, 126, 4, 40, b); bx(x + w - 7, 126, 4, 40, b); }
function mon(x: number, y: number, w: number, h: number, sc: string) { bx(x, y, w, h, '#1c1c24'); r(x + 2, y + 2, w - 4, h - 4, sc); r(x + w / 2 - 2, y + h + 1, 4, 3, '#1c1c24'); r(x + w / 2 - 6, y + h + 4, 12, 2, '#1c1c24'); }
function shelf(x: number, y: number, w: number, h: number, a: string, b: string, n: number) { bx(x, y, w, h, a); r(x + 2, y + 2, w - 4, h - 4, b); for (let i = 1; i < n; i++) r(x + 2, y + Math.round((i * h) / n), w - 4, 2, a); }
function books(x: number, y: number, w: number, cols: string[]) { let cx = x; while (cx < x + w - 2) { const bw = 2 + ((rnd() * 3) | 0), bh = 8 + ((rnd() * 7) | 0); r(cx, y - bh, bw, bh, cols[(rnd() * cols.length) | 0]); cx += bw + (rnd() < 0.15 ? 2 : 0); } }
function plant(x: number, y: number) { [[-4, -10, 6, 8], [2, -16, 6, 14], [8, -9, 6, 7], [-1, -6, 4, 6]].forEach(([a, b, c, d], i) => r(x + a, y + b, c, d, i % 2 ? '#3fa56b' : '#2e7d51')); bx(x, y, 12, 11, '#b5543a'); r(x - 1, y, 14, 3, '#8e3f2b'); }
function rug(x: number, w: number, a: string, b: string) { r(x, 159, w, 7, a); r(x + 4, 162, w - 8, 1, b); }
function flask(x: number, y: number, liq: string) {
  for (let i = 0; i < 10; i++) { const w = 4 + i; r(x + 5 - (w >> 1) - 1, y + 5 + i, w + 2, 1, OUT); }
  r(x + 2, y - 1, 6, 7, OUT);
  for (let i = 0; i < 9; i++) { const w = 4 + i; r(x + 5 - (w >> 1), y + 5 + i, w, 1, i > 3 ? liq : '#d8f2ee'); }
  r(x + 3, y, 4, 6, '#d8f2ee');
}

/* ---------------- ROOMS ---------------- */
export type Room = { bg: () => void; anim: (t: number) => void; dark: number; light: string; tint: string; scan?: boolean; music: { w: OscillatorType; ms: number; g: number; n: number[] } };
const LIGHTS: [number, number][] = [];

export const ROOMS: Record<EgoId, Room> = {
  pixel: {
    dark: 0.58, light: 'rgba(255,214,140,.10)', tint: 'rgba(10,30,70,.14)',
    music: { w: 'triangle', ms: 300, g: 0.03, n: [60, 64, 67, 71, 72, 71, 67, 64, 57, 60, 64, 67, 69, 67, 64, 60] },
    bg() {
      walls(480, '#1f3a46', '#1c3540', '#132a33'); wood(480, '#5a3f33', '#47322a'); rug(150, 130, '#2f6f73', '#3f8f8a'); door(10, '#2b5563', '#24495a');
      win(52, 22, 64, 52, '#0a1430', '#24386a', '#132a33'); seed(3); LIGHTS.length = 0;
      for (let x = 55; x < 112; x += 6 + ((rnd() * 4) | 0)) { const h = 10 + ((rnd() * 22) | 0), w = 5 + ((rnd() * 3) | 0); r(x, 74 - h, Math.min(w, 113 - x), h, '#0b1226'); for (let k = 0; k < 3; k++) LIGHTS.push([x + 1 + (k % 2) * 2, 74 - h + 3 + k * 4]); }
      r(98, 28, 7, 7, '#f6e7c8'); r(100, 30, 2, 2, '#d9c8a6'); bars(52, 22, 64, 52, '#132a33');
      bed(42, 80, '#3b2a2a', '#d9d2c3', '#35a493', '#e8e4d8'); plant(128, 152);
      bx(142, 28, 74, 50, '#8a6a4a'); r(145, 31, 68, 44, '#e9e2cf');
      const sc = ['#f2b84b', '#ff8fa3', '#7fe0c4', '#9fb8ff'];
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { r(149 + i * 16, 35 + j * 13, 11, 9, sc[(i + j) % 4]); r(151 + i * 16, 38 + j * 13, 7, 1, 'rgba(0,0,0,.35)'); r(151 + i * 16, 41 + j * 13, 4, 1, 'rgba(0,0,0,.35)'); }
      bx(228, 92, 26, 74, '#6b2d8a'); r(230, 94, 22, 5, '#f2b84b'); bx(232, 102, 18, 15, '#0d0d1a'); r(228, 120, 26, 7, '#4a1d61'); r(233, 122, 3, 2, '#e5484d'); r(239, 122, 3, 2, '#f2b84b'); r(246, 120, 2, 4, '#ccc'); r(231, 132, 20, 28, '#5a2475'); r(231, 140, 20, 2, '#35a493'); r(231, 146, 20, 2, '#f2b84b');
      desk(266, 86, '#6b4a3a', '#4e362a'); mon(270, 84, 36, 30, '#0e1c24'); mon(310, 90, 32, 24, '#0e1c24'); r(286, 116, 28, 3, '#c9ccd6'); r(318, 117, 4, 2, '#c9ccd6'); bx(336, 113, 6, 7, '#e5484d'); r(346, 96, 2, 24, '#2a2a30'); bx(340, 92, 12, 5, '#f2b84b'); bx(288, 130, 24, 4, '#1c2a33'); r(298, 134, 4, 24, '#1c2a33'); r(290, 160, 20, 3, '#1c2a33');
      shelf(362, 40, 44, 90, '#3b2a2a', '#2a1f20', 4); seed(11); books(365, 62, 38, ['#35a493', '#e5484d', '#f2b84b', '#9fb8ff', '#e9e2cf']); books(365, 85, 38, ['#6b2d8a', '#35a493', '#c9ccd6', '#f2b84b']);
      bx(366, 94, 16, 12, '#c9a46a'); bx(385, 94, 16, 12, '#c9a46a'); r(370, 98, 8, 3, '#f6e7c8'); r(389, 98, 8, 3, '#f6e7c8');
      [0, 1, 2, 3].forEach(i => bx(367 + i * 9, 120, 7, 7, ['#e5484d', '#35a493', '#f2b84b', '#9fb8ff'][i]));
      bx(418, 30, 40, 54, '#f2b84b'); r(422, 36, 16, 16, '#e5484d'); r(438, 52, 16, 16, '#2f6f73'); r(424, 72, 30, 3, OUT); r(424, 77, 20, 2, OUT);
      r(468, 70, 2, 92, '#2a2a30'); bx(462, 62, 14, 8, '#f6e7c8'); r(463, 162, 12, 3, '#2a2a30');
    },
    anim(t) {
      LIGHTS.forEach(([x, y], i) => r(x, y, 1, 1, ((t / 900 + i * 7.3) | 0) % 5 ? '#f2d27a' : '#0b1226'));
      r(273, 87, 30, 3, '#35a493'); r(273, 92, 13, 9, '#1f3a46'); r(288, 92, 13, 9, '#1f3a46'); r(273, 103, 28, 3, '#2a4a58'); r(273, 108, 18, 2, '#2a4a58');
      if ((t / 500 | 0) % 2) r(282 + Math.round(Math.sin(t / 900) * 8), 97, 1, 4, '#fff');
      for (let k = 0; k < 6; k++) r(313, 93 + k * 3, 6 + ((k * 37 + (t / 300 | 0) * 13) % 18), 1, ['#7fe0c4', '#f2b84b', '#ff8fa3'][k % 3]);
      for (let i = 0; i < 3; i++) { const ph = (t / 70 + i * 5) % 14; r(338 + Math.sin(t / 300 + i) * 2, 110 - ph, 1, 1, `rgba(255,255,255,${0.6 - ph / 25})`); }
      const up = Math.sin(t / 500) > 0.5; r(92, 120, 14, 7, '#3a3a46'); r(103, 117, 7, 7, '#3a3a46'); r(103, 115, 2, 2, '#3a3a46'); r(108, 115, 2, 2, '#3a3a46'); r(105, 120, 2, 1, '#111'); r(86, up ? 119 : 123, 6, 2, '#3a3a46');
      const inv = ['1001', '0110', '1111', '1001'], ic = ['#7fe0c4', '#f2b84b', '#ff8fa3'][(t / 600 | 0) % 3];
      inv.forEach((row, j) => row.split("").forEach((v, i) => { if (+v) r(237 + i * 2 + ((t / 400 | 0) % 2), 105 + j * 2, 2, 2, ic); }));
      glow(346, 98, 46, 'rgba(242,184,75,.16)'); glow(290, 100, 60, 'rgba(127,224,196,.10)'); glow(241, 110, 24, 'rgba(255,143,163,.10)');
    },
  },
  helix: {
    dark: 0.5, light: 'rgba(170,120,255,.14)', tint: 'rgba(60,30,110,.10)',
    music: { w: 'sine', ms: 210, g: 0.04, n: [72, 76, 79, 83, 84, 83, 79, 76, 74, 77, 81, 84, 86, 84, 81, 77] },
    bg() {
      r(0, 0, 480, 130, '#3a2f5a'); for (let x = 0; x < 480; x += 12) r(x, 6, 1, 120, '#332950'); for (let y = 18; y < 126; y += 12) r(0, y, 480, 1, '#332950'); r(0, 0, 480, 6, '#271f40'); r(0, 126, 480, 4, '#271f40');
      r(0, 130, 480, 50, '#c7cfcc'); for (let y = 130; y < 180; y += 10) for (let x = 0; x < 480; x += 10) if (((x + y) / 10) % 2) r(x, y, 10, 10, '#b3bcb9'); r(0, 130, 480, 2, '#9aa3a0');
      door(10, '#55487a', '#4a3e6c'); r(17, 66, 14, 10, '#f2d24b'); r(22, 69, 4, 4, OUT);
      bed(42, 74, '#4a3e6c', '#e8e4d8', '#7b5ea7', '#ffffff'); r(124, 58, 4, 2, '#888'); bx(119, 60, 14, 30, '#ece6d6'); r(125, 60, 2, 22, '#c4bca8');
      bx(140, 24, 44, 66, '#1d1638'); r(146, 84, 32, 2, '#7fe0c4');
      r(196, 56, 92, 3, '#8a8f99'); bx(200, 46, 8, 10, '#d8f2ee'); r(201, 50, 6, 5, '#ff8fa3'); bx(212, 44, 8, 12, '#d8f2ee'); r(213, 49, 6, 6, '#7fd3ff'); bx(224, 47, 8, 9, '#d8f2ee'); r(225, 51, 6, 4, '#f2d24b');
      seed(5); books(238, 56, 46, ['#7b5ea7', '#7fe0c4', '#f2d24b', '#ff8fa3', '#e8e4d8']);
      bx(196, 118, 92, 6, '#9aa0aa'); bx(198, 125, 88, 41, '#6f6a8a'); r(198, 140, 88, 1, OUT); r(242, 125, 1, 41, OUT); r(218, 131, 8, 2, '#c4bca8'); r(262, 131, 8, 2, '#c4bca8');
      flask(204, 101, '#6fe39a'); flask(220, 103, '#ff8fa3'); bx(236, 110, 18, 8, '#8a6a4a');
      [0, 1, 2].forEach(i => { bx(238 + i * 5, 98, 2, 12, '#d8f2ee'); r(238 + i * 5, 104, 2, 6, ['#7fd3ff', '#f2d24b', '#6fe39a'][i]); });
      bx(258, 114, 18, 4, '#2a2a3a'); bx(270, 94, 4, 20, '#2a2a3a'); bx(262, 92, 8, 14, '#e8e4d8'); r(263, 88, 5, 4, '#2a2a3a'); r(260, 106, 12, 2, '#2a2a3a');
      r(239, 6, 2, 10, '#222'); bx(232, 16, 16, 4, '#e8e4d8');
      desk(300, 64, '#9aa0aa', '#6f6a8a'); mon(304, 80, 48, 34, '#071a12'); r(316, 116, 26, 3, '#ddd'); bx(320, 140, 20, 4, '#4a3e6c'); r(328, 144, 4, 22, '#4a3e6c');
      bx(378, 84, 38, 82, '#dfe6ea'); r(378, 122, 38, 1, '#9aa3a0'); r(410, 96, 2, 18, '#9aa3a0'); r(410, 130, 2, 18, '#9aa3a0'); bx(384, 90, 18, 8, '#111');
      r(386, 93, 3, 1, '#ff4d4d'); r(391, 91, 4, 5, '#ff4d4d'); r(392, 92, 2, 1, '#111'); r(392, 94, 2, 1, '#111'); r(396, 91, 4, 5, '#ff4d4d'); r(397, 92, 2, 3, '#111');
      r(380, 160, 34, 4, '#f4fbff'); r(386, 132, 8, 8, '#f2d24b'); r(389, 135, 2, 2, OUT);
      win(424, 24, 46, 50, '#1a1238', '#7b5ea7', '#271f40'); seed(9); for (let i = 0; i < 10; i++) r(428 + rnd() * 38, 28 + rnd() * 24, 1, 1, '#f6e7c8'); bars(424, 24, 46, 50, '#271f40'); plant(441, 154);
    },
    anim(t) {
      const cx = 162;
      for (let y = 0; y < 52; y += 2) {
        const a = t / 650 + y * 0.2, s = Math.sin(a), x1 = cx + s * 13, x2 = cx - s * 13, f = Math.cos(a) > 0;
        if (y % 6 === 0) r(Math.min(x1, x2), 30 + y, Math.abs(x1 - x2), 1, 'rgba(246,231,200,.22)');
        r(x1 - 1, 30 + y, 3, 2, f ? '#7fe0c4' : '#2f6f73'); r(x2 - 1, 30 + y, 3, 2, f ? '#7a3b5a' : '#ff8fa3');
      }
      ([[209, 101, '111,227,154'], [225, 103, '255,143,163']] as [number, number, string][]).forEach(([x, y, c], k) => {
        for (let i = 0; i < 4; i++) { const ph = (t / 45 + i * 8 + k * 4) % 30; r(x + Math.sin(t / 200 + i) * 2, y - ph, 2, 2, `rgba(${c},${1 - ph / 30})`); }
      });
      const seq = 'ATGCGTACGTTAGCATGGCCATTAGCGTACGATCG', col: Record<string, string> = { A: '#6fe39a', C: '#7fd3ff', G: '#f2d24b', T: '#ff6b6b' }, off = t / 140 | 0;
      for (let row = 0; row < 5; row++) for (let k = 0; k < 14; k++) r(308 + k * 3, 84 + row * 6, 2, 4, col[seq[(k + off + row * 7) % seq.length]]);
      r(307, 83 + ((t / 700 | 0) % 5) * 6, 43, 6, 'rgba(255,255,255,.12)');
      r(404, 92, 2, 2, (t / 400 | 0) % 2 ? '#6fe39a' : '#1b3a26');
      for (let i = 0; i < 4; i++) { const ph = (t / 60 + i * 9) % 36; r(378 - ph, 162 - ph / 6, 3, 2, `rgba(244,251,255,${0.5 - ph / 80})`); }
      for (let i = 0; i < 10; i++) if (pt(i, t / 700 | 0) > 0.8) r(428 + pt(i, 1) * 38, 28 + pt(i, 2) * 22, 1, 1, '#fff');
      X.fillStyle = 'rgba(232,228,216,.06)'; X.beginPath(); X.moveTo(234, 20); X.lineTo(246, 20); X.lineTo(290, 166); X.lineTo(190, 166); X.fill();
      glow(162, 56, 40, 'rgba(127,224,196,.12)'); glow(328, 98, 40, 'rgba(111,227,154,.10)');
    },
  },
  cipher: {
    dark: 0.74, light: 'rgba(255,60,70,.10)', tint: 'rgba(70,0,10,.10)', scan: true,
    music: { w: 'square', ms: 170, g: 0.018, n: [45, 45, 57, 45, 48, 45, 55, 45, 43, 43, 55, 43, 46, 43, 53, 50] },
    bg() {
      r(0, 0, 480, 130, '#1d1219'); for (let y = 6; y < 126; y += 8) for (let x = (((y - 6) / 8) % 2) * 8; x < 480; x += 16) r(x, y, 15, 7, '#24161f');
      r(0, 0, 480, 6, '#0e080c'); r(0, 126, 480, 4, '#0e080c');
      r(0, 130, 480, 50, '#17121a'); seed(13); for (let i = 0; i < 220; i++) r(rnd() * 480, 130 + rnd() * 50, 1, 1, '#221a26'); r(250, 170, 130, 1, '#0a0a0a');
      bx(10, 58, 28, 70, '#3a3440'); r(13, 62, 22, 62, '#332d39'); [78, 88, 98].forEach(y => r(31, y, 4, 4, '#f2b84b')); bx(14, 84, 8, 10, '#111');
      bx(46, 150, 72, 8, '#2e2e40'); bx(48, 142, 68, 8, '#3e3e55'); bx(68, 139, 50, 10, '#8e3434'); bx(50, 136, 16, 6, '#d0d0d8');
      r(80, 90, 2, 6, '#888'); bx(72, 96, 18, 7, '#d8323c'); r(72, 101, 18, 2, '#4a0d16'); bx(68, 103, 26, 2, '#d8323c');
      bx(100, 40, 26, 34, '#0c0c0f'); r(108, 45, 10, 2, '#d8323c'); r(108, 45, 2, 9, '#d8323c'); r(116, 45, 2, 9, '#d8323c'); bx(106, 54, 14, 12, '#d8323c'); r(112, 58, 2, 4, '#0c0c0f');
      [[138, 26], [192, 26], [138, 62], [192, 62]].forEach(([x, y]) => { bx(x, y, 50, 30, '#0b0b10'); r(x + 2, y + 2, 46, 26, '#03130a'); });
      desk(134, 112, '#2a2430', '#1e1a24'); r(170, 116, 30, 3, '#2c2c36'); r(170, 119, 30, 1, '#1f6f3f'); bx(214, 112, 4, 8, '#e5484d'); bx(220, 112, 4, 8, '#6fe39a');
      bx(178, 128, 26, 6, '#8e3434'); r(189, 134, 4, 22, '#222'); r(180, 160, 22, 3, '#222');
      bx(262, 62, 40, 104, '#101016'); for (let y = 66; y < 160; y += 9) { r(265, y, 34, 7, '#1c1c26'); r(267, y + 3, 16, 1, '#2c2c3a'); }
      bx(318, 28, 72, 54, '#8a5a3a');
      [[324, 34, 14, 16], [346, 32, 16, 12], [368, 38, 14, 18], [330, 58, 16, 14], [356, 60, 18, 14]].forEach(([x, y, w, h]) => { bx(x, y, w, h, '#e8e4d8'); r(x + 2, y + 4, w - 4, 1, '#999'); r(x + 2, y + 7, w - 6, 1, '#999'); r(x + w / 2 - 1, y - 1, 2, 2, '#d8323c'); });
      ([[331, 33, 354, 31], [354, 31, 375, 37], [331, 33, 338, 57], [375, 37, 365, 59], [338, 57, 365, 59]] as [number, number, number, number][]).forEach(a => ln(a[0], a[1], a[2], a[3], '#d8323c'));
      r(242, 0, 2, 6, '#222'); bx(236, 6, 8, 5, '#5a0f18');
      bx(412, 140, 30, 26, '#4a3a2a'); ln(412, 140, 441, 165, '#2e2418'); ln(441, 140, 412, 165, '#2e2418'); bx(446, 150, 22, 16, '#4a3a2a');
    },
    anim(t) {
      [[138, 26], [192, 26], [192, 62]].forEach(([x, y], m) => {
        for (let c = 0; c < 15; c++) {
          const sp = 1 + (c % 3) * 0.45, hy = ((t / 60) * sp + c * 17 + m * 31) % 40;
          for (let k = 0; k < 6; k++) { const yy = Math.floor(hy - k * 2); if (yy >= 0 && yy < 26) r(x + 3 + c * 3, y + 2 + yy, 2, 2, k ? `rgba(93,255,157,${0.75 - k * 0.12})` : '#d6ffe6'); }
        }
      });
      const a = t / 600, cx = 163, cy = 77; r(140, 64, 46, 26, '#03130a');
      for (let k = 0; k < 12; k++) r(cx + Math.cos(a) * k, cy + Math.sin(a) * k, 1, 1, `rgba(93,255,157,${1 - k / 16})`);
      [[155, 70], [172, 82], [168, 68], [150, 84]].forEach(([px, py]) => { const ang = Math.atan2(py - cy, px - cx), d = (((a - ang) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); r(px, py, 2, 2, `rgba(255,77,77,${Math.max(0.15, 1 - d)})`); });
      for (let y = 66; y < 160; y += 9) for (let k = 0; k < 4; k++) r(288 + k * 3, y + 3, 2, 2, ['#5dff9d', '#f2b84b', '#1a1a1a', '#5dff9d'][((t / (160 + k * 70) + y * 3 + k * 11) | 0) % 4]);
      r(16, 86, 4, 2, (t / 700 | 0) % 2 ? '#ff4d4d' : '#5dff9d');
      const fl = Math.sin(t / 90) * Math.sin(t / 37) > 0.85, nc = fl ? '#5a1a20' : '#ff4655';
      r(402, 72, 40, 2, nc); r(410, 54, 24, 2, nc); r(410, 54, 2, 18, nc); r(432, 54, 2, 18, nc); r(410, 66, 24, 2, nc); if (!fl) glow(422, 64, 40, 'rgba(255,70,85,.2)');
      const it = (Math.cos(t / 500) + 1) / 2; r(237, 7, 6, 3, it > 0.5 ? '#ff3b3b' : '#5a0f18'); glow(240, 10, 150, `rgba(255,40,40,${0.13 * it})`);
      glow(190, 58, 70, 'rgba(93,255,157,.10)');
    },
  },
  elpidio: {
    dark: 0.12, light: 'rgba(255,230,160,.12)', tint: 'rgba(255,170,60,.05)',
    music: { w: 'triangle', ms: 190, g: 0.035, n: [64, 67, 71, 72, 71, 67, 64, 62, 60, 64, 67, 69, 67, 64, 62, 59] },
    bg() {
      walls(480, '#f3cf8f', '#ecc27f', '#b9804c', 20); r(0, 96, 480, 30, '#d9a066'); r(0, 96, 480, 2, '#b9804c'); wood(480, '#9a6a44', '#82583a'); rug(150, 110, '#e5484d', '#f2b84b');
      door(10, '#b5643a', '#a0552f'); win(48, 20, 72, 56, '#5cc6ef', '#c9f0ff', '#b9804c'); r(51, 60, 66, 10, '#2aa6c9'); r(51, 69, 66, 4, '#f2dca0'); r(60, 28, 10, 10, '#ffe36b');
      bed(42, 82, '#8a5a3a', '#f6efe0', '#3f5a8a', '#ffffff'); [78, 90, 102].forEach(x => r(x, 127, 3, 14, '#5a78ab'));
      bx(132, 30, 36, 24, '#fff'); r(132, 30, 16, 10, '#002d62'); r(152, 30, 16, 10, '#ce1126'); r(132, 44, 16, 10, '#ce1126'); r(152, 44, 16, 10, '#002d62'); r(148, 40, 4, 4, '#2e7d51');
      r(181, 37, 58, 10, OUT); for (let i = 0; i < 14; i++) r(182 + i * 4, 38, 4, 8, i % 2 ? '#a50044' : '#1f3f8f'); for (let i = 0; i < 28; i++) r(182 + i * 2, 46, 1, 3, i % 4 < 2 ? '#1f3f8f' : '#a50044');
      bx(180, 118, 3, 48, '#f4f4f4'); bx(229, 118, 3, 48, '#f4f4f4'); bx(180, 116, 52, 3, '#f4f4f4');
      for (let x = 186; x < 229; x += 4) r(x, 119, 1, 46, 'rgba(255,255,255,.35)'); for (let y = 123; y < 166; y += 4) r(183, y, 46, 1, 'rgba(255,255,255,.35)');
      r(238, 161, 14, 2, '#555'); bx(236, 157, 4, 8, '#333'); bx(250, 157, 4, 8, '#333');
      shelf(258, 52, 50, 114, '#8a5a3a', '#6b4428', 5); seed(21); for (let k = 1; k <= 5; k++) books(261, 52 + Math.round((k * 114) / 5), 44, ['#e5484d', '#3f5a8a', '#f2b84b', '#2e7d51', '#f6efe0', '#a50044']); plant(276, 41);
      bx(318, 122, 98, 44, '#c98d5a'); r(318, 119, 98, 4, '#f0ece4'); r(352, 124, 1, 42, OUT); r(386, 124, 1, 42, OUT); r(347, 140, 2, 4, '#5a3a2a'); r(381, 140, 2, 4, '#5a3a2a');
      bx(322, 114, 30, 5, '#2a2a30'); r(326, 113, 8, 1, '#e5484d'); r(340, 113, 8, 1, '#e5484d'); bx(326, 102, 22, 11, '#5a5a64'); r(325, 100, 24, 3, '#6e6e78'); r(336, 98, 2, 2, '#222');
      bx(360, 115, 22, 4, '#c9a46a'); r(362, 112, 10, 3, '#f2d24b'); r(372, 113, 6, 2, '#f2d24b'); r(376, 111, 4, 4, '#e5484d');
      r(324, 64, 88, 2, '#555'); bx(330, 70, 12, 12, '#3a3a40'); r(335, 66, 2, 4, '#555'); bx(350, 68, 10, 10, '#b87333'); r(354, 66, 2, 2, '#555'); r(372, 66, 2, 14, '#c9a46a'); r(371, 78, 4, 4, '#c9a46a');
      r(386, 80, 26, 2, '#8a5a3a'); bx(388, 73, 5, 7, '#e5484d'); bx(395, 73, 5, 7, '#f2b84b'); bx(402, 73, 5, 7, '#3fa56b');
      bx(426, 34, 20, 16, '#f6efe0'); r(428, 36, 16, 12, '#7fd0f0'); r(432, 42, 3, 6, '#3f5a8a'); r(438, 41, 3, 7, '#e5484d');
      bx(450, 30, 22, 28, '#f6efe0'); r(452, 32, 18, 24, '#fff'); [36, 40, 44].forEach(y => r(455, y, 12, 1, '#999')); r(458, 49, 6, 4, '#ce1126');
      bx(428, 56, 18, 14, '#f6efe0'); r(430, 58, 14, 10, '#f2b84b'); r(434, 62, 6, 6, '#2e7d51');
      bx(424, 126, 50, 4, '#8a5a3a'); r(428, 130, 3, 36, '#8a5a3a'); r(467, 130, 3, 36, '#8a5a3a'); bx(440, 114, 8, 8, '#f2b84b'); r(442, 122, 4, 3, '#c98d2c'); r(441, 125, 6, 1, '#c98d2c');
    },
    anim(t) {
      X.save(); X.beginPath(); X.rect(51, 23, 66, 50); X.clip();
      for (let i = 0; i < 3; i++) { const cx = ((t / 90 + i * 60) % 110) + 30; r(cx, 30 + i * 8, 14, 3, '#fff'); r(cx + 3, 28 + i * 8, 8, 2, '#fff'); }
      const sw = Math.sin(t / 900) * 2; let tx = 100, ty = 73;
      for (let k = 0; k < 11; k++) { tx = 100 - k * 0.6 + (sw * k) / 10; ty = 73 - k * 3; r(tx, ty, 3, 3, '#8a5a3a'); }
      [[-16, 6], [-12, -2], [14, 5], [11, -3], [0, -7]].forEach(([dx, dy]) => { ln(tx + 1, ty, tx + dx + sw, ty + dy + Math.abs(dx) / 3, '#2e7d51'); ln(tx + 1, ty + 1, tx + dx + sw, ty + dy + 1 + Math.abs(dx) / 3, '#3fa56b'); });
      X.restore(); bars(48, 20, 72, 56, '#b9804c');
      X.fillStyle = `rgba(255,236,170,${0.13 + Math.sin(t / 1500) * 0.03})`; X.beginPath(); X.moveTo(52, 76); X.lineTo(118, 76); X.lineTo(200, 170); X.lineTo(122, 170); X.fill();
      for (let i = 0; i < 10; i++) r(70 + ((i * 23 + t / 60) % 110), 90 + ((i * 37 + t / 45) % 70), 1, 1, 'rgba(255,240,190,.7)');
      for (let i = 0; i < 5; i++) { const ph = (t / 55 + i * 6) % 28; r(334 + Math.sin(t / 250 + i * 2) * 3 + i * 2, 98 - ph, 2, 2, `rgba(255,255,255,${0.65 - ph / 45})`); }
      const by = 157 - Math.abs(Math.sin(t / 380)) * 7; bx(202, by, 8, 8, '#f4f4f4'); r(205, by + 3, 2, 2, '#222'); r(203, by + 1, 2, 1, '#222'); r(207, by + 5, 2, 1, '#222'); r(201, 165, 10, 1, 'rgba(0,0,0,.25)');
      r(239, 0, 2, 8, '#5a3a2a'); if ((t / 90 | 0) % 2) r(212, 10, 56, 2, '#7a4e33'); else r(226, 9, 28, 4, '#7a4e33'); bx(236, 8, 8, 4, '#5a3a2a');
      glow(337, 108, 30, 'rgba(229,72,77,.12)');
    },
  },
};

/* Cached room backgrounds (480×180), shared by the select stage and rooms. */
const BGC = new Map<EgoId, HTMLCanvasElement>();
export function roomBg(id: EgoId): HTMLCanvasElement {
  let b = BGC.get(id);
  if (!b) { const prev = X; b = document.createElement('canvas'); b.width = 480; b.height = 180; use(b.getContext('2d')!); ROOMS[id].bg(); BGC.set(id, b); if (prev) X = prev; }
  return b;
}

/* Taller version of a room (480×240) so it can fill the screen:
   30px more wall above and 30px more floor below. Room drawing
   code keeps its own 0–180 coordinates, offset by OY. */
export const OY = 30;
const TALL = new Map<EgoId, HTMLCanvasElement>();
export function roomTall(id: EgoId): HTMLCanvasElement {
  let t = TALL.get(id);
  if (!t) {
    const b = roomBg(id);
    t = document.createElement('canvas'); t.width = 480; t.height = 180 + OY * 2;
    const c = t.getContext('2d')!; c.imageSmoothingEnabled = false;
    c.drawImage(b, 0, 10, 480, 1, 0, 0, 480, OY + 6);      // wall continues up
    c.drawImage(b, 0, 0, 480, 6, 0, 0, 480, 6);            // ceiling trim
    c.drawImage(b, 0, 0, 480, 180, 0, OY, 480, 180);       // the room
    for (let y = OY + 180; y < 180 + OY * 2; y += 12) c.drawImage(b, 0, 167, 480, 12, 0, y, 480, 12); // clean floor continues down
    TALL.set(id, t);
  }
  return t;
}
