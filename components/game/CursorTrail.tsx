'use client';
/* Mouse trail shaped like a DNA double helix, flowing out of the back of the
   cursor. Two pixel strands twist around the path the pointer just took, joined by base-pair rungs (A–T, C–G).
   It is redrawn from scratch every frame from the last ~0.6 s of movement,
   so it never leaves marks behind: when the mouse stops, the helix retracts
   into the cursor. Mouse/trackpad only; off when motion is reduced. */
import React, { useEffect, useRef } from 'react';
import { useStill } from '@/lib/game/motion';

const LIFE = 700;          // ms a point of the path stays alive
const STEP = 3;            // px between resampled path points
const TWIST = 16;          // px of path per half turn
const RUNG = 13;           // px of path between base pairs
const SEQ = 'ATGCGTACGATCCGTAGCTAGGCATTACGGATC';
const BASE: Record<string, string> = { A: '#7dff8a', T: '#ff7a9c', C: '#7fd3ff', G: '#ffe45c' };
const PAIR: Record<string, string> = { A: 'T', T: 'A', C: 'G', G: 'C' };

type P = { x: number; y: number; t: number; d: number };

/* The trail starts at the back of the pixel cursor, not at its tip.
   Offsets are from the click point (hotspot) to the tail of each cursor image:
   the arrow's stem ends down-right, the pointing hand's wrist is to the left. */
const HAND = '.gm button, .gm a, .gm label, .gm .gm-hot, .gm .gm-stage canvas, .gm input[type="checkbox"]';
const TAIL = { arrow: [15, 28], hand: [-29, 5] } as const;

export default function CursorTrail({ off = false }: { off?: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const still = useStill();
  useEffect(() => {
    const c = cv.current;
    if (!c || still || off || !window.matchMedia('(pointer: fine)').matches) return;
    const x = c.getContext('2d')!;
    let W = 0, H = 0, raf = 0, dist = 0, cursor: 'arrow' | 'hand' = 'arrow';
    const pts: P[] = [];
    const size = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    const add = (px: number, py: number, t: number) => {
      const last = pts[pts.length - 1];
      if (!last) { pts.push({ x: px, y: py, t, d: dist }); return; }
      const dx = px - last.x, dy = py - last.y, len = Math.hypot(dx, dy);
      if (len < STEP) return;
      const n = Math.floor(len / STEP);
      for (let i = 1; i <= n; i++) { dist += STEP; pts.push({ x: last.x + (dx * i) / n, y: last.y + (dy * i) / n, t, d: dist }); }
      if (pts.length > 260) pts.splice(0, pts.length - 260);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const kind = (e.target as Element | null)?.closest?.(HAND) ? 'hand' : 'arrow';
      if (kind !== cursor) { cursor = kind; pts.length = 0; } // new cursor shape: restart the trail from its tail
      const [ox, oy] = TAIL[kind];
      const evs = (e.getCoalescedEvents?.() || []) as PointerEvent[];
      const now = performance.now();
      (evs.length ? evs : [e]).forEach(ev => add(ev.clientX + ox, ev.clientY + oy, now));
    };
    const leave = () => { pts.length = 0; };
    const dot = (px: number, py: number, s: number, col: string, a: number) => {
      x.globalAlpha = a; x.fillStyle = col;
      x.fillRect(Math.round(px - s / 2), Math.round(py - s / 2), s, s);
    };
    const frame = (now: number) => {
      x.clearRect(0, 0, W, H);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      const n = pts.length;
      if (n > 2) {
        const head = pts[n - 1].d;
        for (let i = 0; i < n; i++) {
          const p = pts[i];
          const a0 = pts[Math.max(0, i - 2)], a1 = pts[Math.min(n - 1, i + 2)];
          let tx = a1.x - a0.x, ty = a1.y - a0.y;
          const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
          const nx = -ty, ny = tx;
          // fade with age and toward the tail; the helix narrows at both ends
          const age = 1 - (now - p.t) / LIFE, fromHead = (head - p.d) / 60;
          const k = Math.max(0, Math.min(1, age)) * Math.min(1, (i + 1) / 8);
          const amp = 10 * Math.min(1, fromHead + 0.35) * Math.max(0.35, k);
          const ph = (p.d / TWIST) * Math.PI, sn = Math.sin(ph), cs = Math.cos(ph);
          const ax = p.x + nx * amp * sn, ay = p.y + ny * amp * sn;
          const bx = p.x - nx * amp * sn, by = p.y - ny * amp * sn;
          // base-pair rung every RUNG px of path
          if (Math.floor(p.d / RUNG) !== Math.floor((p.d - STEP) / RUNG) && Math.abs(sn) > 0.35) {
            const b = SEQ[Math.floor(p.d / RUNG) % SEQ.length];
            for (let s = 1; s < 6; s++) {
              const f = s / 6;
              dot(ax + (bx - ax) * f, ay + (by - ay) * f, 3, f < 0.5 ? BASE[b] : BASE[PAIR[b]], 0.9 * k);
            }
          }
          // strands: the one in front is brighter and a pixel bigger
          dot(ax, ay, cs > 0 ? 4 : 3, '#ffffff', (cs > 0 ? 1 : 0.55) * k);
          dot(bx, by, cs > 0 ? 3 : 4, '#c9b6ff', (cs > 0 ? 0.55 : 1) * k);
        }
      }
      x.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      x.clearRect(0, 0, W, H);
    };
  }, [still, off]);
  return <canvas ref={cv} className="gm-curtrail" aria-hidden />;
}
