/* Room collision and depth.

   Every piece of furniture standing on the floor, interactive or decorative,
   is listed per room (from the drawing code in draw.ts). Each one occupies a
   band of floor with real depth: free floor behind it (toward the wall) and in
   front of it, so the character can walk around and behind things. When the
   character is behind a piece, that piece is drawn again on top so it hides
   them; only its own pixels are redrawn (wall and floor pixels inside its box
   are left out, using the plain strip of wall/floor at the room's left edge). */

export type Obstacle = { x0: number; x1: number; base: number; back: number; overlay: HTMLCanvasElement };
export const DEPTH = 12;    // how deep a piece of furniture is, in floor units

// [x0, x1, top, base] in room coordinates (base = where it touches the floor)
type Piece = [number, number, number, number];
export const FURNITURE: Record<string, Piece[]> = {
  pixel: [
    [42, 122, 104, 166],   // bed
    [124, 142, 136, 163],  // plant
    [228, 254, 92, 166],   // arcade
    [266, 352, 84, 166],   // desk, monitors and chair
    [462, 476, 62, 165],   // floor lamp
  ],
  helix: [
    [42, 116, 104, 166],   // bed
    [196, 288, 90, 166],   // lab bench
    [300, 364, 78, 166],   // sequencer desk and stool
    [378, 416, 84, 166],   // freezer
    [437, 455, 136, 165],  // plant
  ],
  cipher: [
    [46, 118, 132, 166],   // bunk
    [134, 246, 100, 166],  // desk and chair
    [262, 302, 62, 166],   // server rack
    [412, 442, 140, 166],  // crate
    [446, 468, 150, 166],  // small crate
  ],
  elpidio: [
    [42, 124, 104, 166],   // bed
    [180, 232, 116, 166],  // soccer goal
    [236, 254, 155, 165],  // cones and ball
    [258, 308, 40, 166],   // bookshelf and plant
    [318, 416, 98, 166],   // kitchen counter
    [424, 474, 112, 166],  // side table and lamp
  ],
};

export function buildObstacles(room: string, bg: HTMLCanvasElement, oy: number): Obstacle[] {
  const W = bg.width, H = bg.height;
  const data = bg.getContext('2d')!.getImageData(0, 0, W, H).data;
  const col = (x: number, y: number) => { const i = (y * W + x) * 4; return (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]; };
  const plain: Set<number>[] = [];
  for (let y = 0; y < H; y++) { const s = new Set<number>(); for (let x = 0; x < 8; x++) s.add(col(x, y)); plain.push(s); }
  return (FURNITURE[room] || []).map(([x0, x1, top, base]) => {
    const ov = document.createElement('canvas'); ov.width = W; ov.height = H;
    const octx = ov.getContext('2d')!, img = octx.createImageData(W, H);
    for (let y = Math.max(0, top + oy - 2); y <= Math.min(H - 1, base + oy); y++) for (let x = Math.max(0, x0 - 1); x <= Math.min(W - 1, x1); x++) {
      if (plain[y].has(col(x, y))) continue;
      const i = (y * W + x) * 4;
      img.data[i] = data[i]; img.data[i + 1] = data[i + 1]; img.data[i + 2] = data[i + 2]; img.data[i + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    return { x0, x1, base, back: base - DEPTH, overlay: ov };
  });
}

/* ---------- movement helpers (room coordinates, feet position) ---------- */
export const blocked = (obs: Obstacle[], half: number, x: number, y: number) =>
  obs.some(o => x + half > o.x0 && x - half < o.x1 && y >= o.back && y <= o.base + 2);

export function clearLine(obs: Obstacle[], half: number, x0: number, y0: number, x1: number, y1: number) {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2);
  for (let i = 1; i <= n; i++) if (blocked(obs, half, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n)) return false;
  return true;
}

/* Grid pathfinding (BFS over the floor) with line-of-sight smoothing. */
export function findPath(obs: Obstacle[], half: number, box: { x0: number; x1: number; y0: number; y1: number }, sx: number, sy: number, tx: number, ty: number) {
  const CX = 3, CY = 2;
  const cols = Math.floor((box.x1 - box.x0) / CX) + 1, rows = Math.floor((box.y1 - box.y0) / CY) + 1;
  const cx = (i: number) => box.x0 + (i % cols) * CX, cy = (i: number) => box.y0 + Math.floor(i / cols) * CY;
  const free = new Uint8Array(cols * rows);
  for (let i = 0; i < free.length; i++) free[i] = blocked(obs, half, cx(i), cy(i)) ? 0 : 1;
  const cell = (x: number, y: number) => Math.max(0, Math.min(rows - 1, Math.round((y - box.y0) / CY))) * cols + Math.max(0, Math.min(cols - 1, Math.round((x - box.x0) / CX)));
  const nearestFree = (i: number) => {
    if (free[i]) return i;
    let best = -1, bd = 1e9;
    for (let j = 0; j < free.length; j++) if (free[j]) { const d = Math.hypot(cx(j) - cx(i), (cy(j) - cy(i)) * 1.5); if (d < bd) { bd = d; best = j; } }
    return best;
  };
  const start = nearestFree(cell(sx, sy)), goal = nearestFree(cell(tx, ty));
  if (start < 0 || goal < 0) return [];
  const prev = new Int32Array(free.length).fill(-1); prev[start] = start;
  const q = [start];
  for (let h = 0; h < q.length && prev[goal] < 0; h++) {
    const i = q[h], x = i % cols, y = (i / cols) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const j = ny * cols + nx;
      if (!free[j] || prev[j] >= 0) continue;
      if (dx && dy && (!free[y * cols + nx] || !free[ny * cols + x])) continue; // no corner cutting
      prev[j] = i; q.push(j);
    }
  }
  if (prev[goal] < 0) return [];
  const cells: number[] = [];
  for (let i = goal; i !== start; i = prev[i]) cells.push(i);
  cells.reverse();
  const pts = cells.map(i => ({ x: cx(i), y: cy(i) }));
  if (free[cell(tx, ty)] && !blocked(obs, half, tx, ty)) pts[pts.length - 1] = { x: tx, y: ty };
  // string-pulling: keep only the corners
  const out: { x: number; y: number }[] = [];
  let ax = sx, ay = sy, k = 0;
  while (k < pts.length) {
    let far = k;
    for (let j = pts.length - 1; j > k; j--) if (clearLine(obs, half, ax, ay, pts[j].x, pts[j].y)) { far = j; break; }
    out.push(pts[far]); ax = pts[far].x; ay = pts[far].y; k = far + 1;
  }
  return out;
}
