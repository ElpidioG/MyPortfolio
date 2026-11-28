'use client';
/* A bedroom you explore. Walk anywhere on the floor with WASD / arrows or by
   clicking (tapping) the floor; the character gets a little smaller toward the
   back wall. Walk up to an object and press E (or Enter/Space) to look at it,
   click an object to walk over and open it, or press 1–6 to go straight there.
   The cursor still carries a soft lamp for atmosphere. */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HELP, tr, UI, type Ego, type Item, type Lang } from '@/data/game';
import { ROOMS, sprite, use, r, roomTall, OY } from '@/lib/game/draw';
import { isStill } from '@/lib/game/motion';
import AudioEngine from '@/lib/audio';

// feet can stand anywhere on the floor band (room coordinates)
const FX0 = 14, FX1 = 466, FY0 = 140, FY1 = 180;
const HALF = 10;         // half the character's body width (keeps the sprite from overlapping furniture from the side)
const FRONT = FY1 - 3;   // the strip in front of the furniture is always walkable

/* Collision: furniture standing on the floor blocks a footprint from the back
   wall to just in front of its base. Wall items (door, posters, shelves that
   end at the wall line) don't block. */
type Box = { x0: number; x1: number; y1: number };
const boxesFor = (items: Item[]): Box[] =>
  items.filter(it => it.id !== 'door' && it.y + it.h + 2 > FY0).map(it => ({ x0: it.x + 3, x1: it.x + it.w - 3, y1: it.y + it.h + 2 }));
const hits = (bx: Box[], x: number, y: number) => bx.some(b => x + HALF > b.x0 && x - HALF < b.x1 && y <= b.y1);
const clearLine = (bx: Box[], x0: number, y0: number, x1: number, y1: number) => {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3);
  for (let i = 1; i <= n; i++) if (hits(bx, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n)) return false;
  return true;
};
/* A free spot nearest to (x, y): step forward (toward the camera) out of any footprint. */
const freeSpot = (bx: Box[], x: number, y: number) => {
  let ty = y;
  for (const b of bx) if (x + HALF > b.x0 && x - HALF < b.x1 && ty <= b.y1) ty = b.y1 + 1;
  return { x, y: Math.min(FY1, ty) };
};
/* Route to (tx, ty): straight if nothing is in the way, otherwise around the
   furniture by way of the open strip at the front of the room. */
const route = (bx: Box[], px: number, py: number, tx: number, ty: number) => {
  if (clearLine(bx, px, py, tx, ty)) return [{ x: tx, y: ty }];
  const pts = [{ x: px, y: FRONT }, { x: tx, y: FRONT }, { x: tx, y: ty }];
  return pts.filter((q, i) => !(i === 0 && Math.abs(q.y - py) < 1) && !(i === 2 && Math.abs(ty - FRONT) < 1));
};

const VW = 480, VH = 180 + OY * 2;
const MOVE: Record<string, 'l' | 'r' | 'u' | 'd'> = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd' };

export default function Room({ ego, lang, isOpen, onOpen, sfx }: {
  ego: Ego; lang: Lang; isOpen: boolean; onOpen: (it: Item) => void; sfx: (k: 'hover' | 'click') => void;
}) {
  const cv = useRef<HTMLCanvasElement>(null);
  const hots = useRef<(HTMLButtonElement | null)[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [labels, setLabels] = useState(true);
  const [touch, setTouch] = useState(false);
  const [near, setNear] = useState<number | null>(null);
  const keys = useRef({ l: false, r: false, u: false, d: false });
  const S = useRef({ px: 72, py: FRONT, path: [] as { x: number; y: number }[], go: null as Item | null, near: -1, dir: 1, walk: 0, mx: -1, my: -1, lx: 240, ly: 140, zoom: 0, zoomOn: null as Item | null, open: false, sel: null as Item | null });
  const shown = sel ?? near;
  const item = shown === null ? null : ego.items[shown];

  useEffect(() => { S.current.open = isOpen; if (!isOpen) S.current.zoomOn = null; }, [isOpen]);
  useEffect(() => { S.current.sel = item; }, [item]);
  useEffect(() => { setTouch(window.matchMedia('(hover: none)').matches); try { setLabels(localStorage.getItem('em-labels') !== 'off'); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem('em-labels', labels ? 'on' : 'off'); } catch {} }, [labels]);

  useEffect(() => {
    const c = cv.current!; const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false;
    const room = ROOMS[ego.id], bg = roomTall(ego.id);
    const spr = [sprite(ego.id, false), sprite(ego.id, true)];
    const dk = document.createElement('canvas'); dk.width = VW; dk.height = VH; const dctx = dk.getContext('2d')!;
    const s = S.current, bx = boxesFor(ego.items); s.px = 72; s.py = FRONT; s.path = []; s.go = null; s.near = -1; s.zoom = 0; s.zoomOn = null;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const t = isStill() ? 0 : now;
      const dt = Math.min(50, now - last) / 16.67; last = now;
      // movement: keys win over a click target
      const k = keys.current;
      let vx = (k.r ? 1 : 0) - (k.l ? 1 : 0), vy = (k.d ? 1 : 0) - (k.u ? 1 : 0), spd = 2.6;
      if ((vx || vy) && !s.zoomOn && !s.open) { s.path = []; s.go = null; }
      else if (s.path.length) {
        const q = s.path[0], dx = q.x - s.px, dy = q.y - s.py, d = Math.hypot(dx, dy);
        spd = s.go ? 4.6 : 3;
        if (isStill()) { const last = s.path[s.path.length - 1]; s.px = last.x; s.py = last.y; s.path = []; }
        else if (d < spd * dt + 0.5) { s.px = q.x; s.py = q.y; s.path.shift(); }
        if (s.path.length) { const q2 = s.path[0], d2 = Math.hypot(q2.x - s.px, q2.y - s.py) || 1; vx = (q2.x - s.px) / d2; vy = (q2.y - s.py) / d2; }
        else { vx = vy = 0; if (s.go) { s.zoomOn = s.go; s.go = null; } }
      } else { vx = vy = 0; }
      if (s.zoomOn || s.open) vx = vy = 0;
      if (vx || vy) {
        const len = Math.hypot(vx, vy) || 1;
        // move each axis separately so the character slides along furniture instead of passing through it
        const nx = Math.max(FX0, Math.min(FX1, s.px + (vx / len) * spd * dt));
        if (!hits(bx, nx, s.py)) s.px = nx;
        const ny = Math.max(FY0, Math.min(FY1, s.py + (vy / len) * spd * (s.path.length ? 1 : 0.6) * dt));
        if (!hits(bx, s.px, ny)) s.py = ny;
        if (Math.abs(vx) > 0.15) s.dir = vx > 0 ? 1 : -1;
        s.walk++;
        if (s.walk % 16 === 1) AudioEngine.step();
      } else s.walk = 0;
      // which object is the character standing next to?
      let n = -1, best = 1e9;
      ego.items.forEach((it, i) => { const d = Math.abs(it.x + it.w / 2 - s.px); if (d < Math.max(22, it.w / 2 + 10) && d < best) { best = d; n = i; } });
      if (n !== s.near) { s.near = n; setNear(n < 0 ? null : n); }
      const zt = s.zoomOn || s.open ? 1 : 0;
      s.zoom += (zt - s.zoom) * (isStill() ? 1 : 0.22);
      if (s.zoomOn && !s.open && s.zoom > 0.85) { const it = s.zoomOn; s.open = true; onOpen(it); }
      const f = s.zoomOn, sc = 1 + s.zoom * 0.6;
      const fx = f ? f.x + f.w / 2 : VW / 2, fy = f ? f.y + f.h / 2 + OY : VH / 2;

      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, VW, VH);
      ctx.translate(fx, fy); ctx.scale(sc, sc); ctx.translate(-fx, -fy);
      use(ctx); ctx.drawImage(bg, 0, 0); ctx.translate(0, OY); room.anim(t);
      const frame = spr[s.walk && (s.walk >> 3) & 1 ? 1 : 0], bob = s.walk ? 0 : ((t / 480) | 0) % 2;
      // a little smaller toward the back wall
      const dep = 0.8 + 0.2 * ((s.py - FY0) / (FY1 - FY0)), sw = Math.round(40 * dep), sh = Math.round(52 * dep);
      const feet = Math.round(s.py), top = feet - sh + bob;
      r(s.px - sw * 0.33, feet - 1, sw * 0.66, 3, 'rgba(0,0,0,.28)');
      ctx.save();
      if (s.dir < 0) { ctx.translate(Math.round(s.px), 0); ctx.scale(-1, 1); ctx.drawImage(frame, -sw / 2, top, sw, sh); }
      else ctx.drawImage(frame, Math.round(s.px) - sw / 2, top, sw, sh);
      ctx.restore();
      // "press E" bubble over the head when next to an object
      if (s.near >= 0 && !s.zoomOn && !s.open && !s.walk) {
        const bx = Math.round(s.px) - 5, by = top - 12 - (((t / 400) | 0) % 2);
        r(bx, by, 11, 9, '#ffe45c'); r(bx + 4, by + 9, 3, 2, '#ffe45c');
        r(bx + 3, by + 2, 5, 1, '#1a0c3e'); r(bx + 3, by + 4, 4, 1, '#1a0c3e'); r(bx + 3, by + 6, 5, 1, '#1a0c3e'); r(bx + 3, by + 2, 1, 5, '#1a0c3e');
      }
      // highlight ring on the picked object
      const h = s.sel || (s.near >= 0 ? ego.items[s.near] : null);
      if (h && s.zoom < 0.2) { const p = ((t / 500) | 0) % 2; ctx.strokeStyle = p ? 'rgba(255,217,138,.9)' : 'rgba(255,217,138,.55)'; ctx.lineWidth = 1; ctx.strokeRect(h.x - 3.5, h.y - 3.5, h.w + 7, h.h + 7); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      // soft lamp: atmosphere only, never hides anything important
      s.lx += ((s.mx >= 0 ? s.mx : s.px) - s.lx) * 0.25; s.ly += ((s.mx >= 0 ? s.my : 120 + OY) - s.ly) * 0.25;
      if (room.dark > 0.05) {
        dctx.globalCompositeOperation = 'source-over'; dctx.clearRect(0, 0, VW, VH);
        dctx.fillStyle = `rgba(6,3,12,${room.dark * 0.55 * (1 - s.zoom)})`; dctx.fillRect(0, 0, VW, VH);
        dctx.globalCompositeOperation = 'destination-out';
        const hole = (x: number, y: number, rad: number, a: number) => { const g = dctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); dctx.fillStyle = g; dctx.fillRect(x - rad, y - rad, rad * 2, rad * 2); };
        hole(s.lx, s.ly, 90, 1);
        if (h) hole(h.x + h.w / 2, h.y + h.h / 2 + OY, Math.max(h.w, h.h), 1);
        ctx.drawImage(dk, 0, 0);
      }
      ctx.globalCompositeOperation = 'lighter';
      const lg = ctx.createRadialGradient(s.lx, s.ly, 0, s.lx, s.ly, 90); lg.addColorStop(0, room.light); lg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, VW, VH);
      ctx.globalCompositeOperation = 'source-over';
      r(0, 0, VW, VH, room.tint);
      const vg = ctx.createRadialGradient(VW / 2, VH / 2, 110, VW / 2, VH / 2, 280); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ego.id]);

  // walk over to an object, then open it
  const open = useCallback((i: number) => {
    const it = ego.items[i], s = S.current; if (!it || s.open || s.zoomOn) return;
    sfx('click'); setSel(i);
    const c = Math.max(FX0 + 12, Math.min(FX1 - 12, it.x + it.w / 2));
    s.dir = c >= s.px ? 1 : -1;
    const spot = freeSpot(boxesFor(ego.items), c, Math.max(it.y + it.h + 4, FY0));
    if (Math.hypot(spot.x - s.px, spot.y - s.py) < 6) { s.zoomOn = it; return; }
    s.path = route(boxesFor(ego.items), s.px, s.py, spot.x, spot.y); s.go = it;
  }, [ego, sfx]);
  // click / tap on the floor: walk there
  const walkTo = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button') || isOpen) return;
    const b = cv.current!.getBoundingClientRect(), s = S.current;
    const x = ((e.clientX - b.left) / b.width) * VW, y = ((e.clientY - b.top) / b.height) * VH - OY;
    s.go = null; setSel(null);
    const bx = boxesFor(ego.items), spot = freeSpot(bx, Math.max(FX0, Math.min(FX1, x)), Math.max(FY0, Math.min(FY1, y)));
    s.path = route(bx, s.px, s.py, spot.x, spot.y);
  };
  const pick = useCallback((i: number) => {
    const s = S.current, it = ego.items[i]; setSel(i); sfx('hover');
    s.dir = it.x + it.w / 2 >= s.px ? 1 : -1;
  }, [ego, sfx]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (isOpen || (e.target as HTMLElement).closest('input,textarea')) return;
      const n = ego.items.length;
      const dir = MOVE[e.key];
      if (dir) { e.preventDefault(); keys.current[dir] = true; setSel(null); return; }
      if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter' || e.key === ' ') && !(e.target as HTMLElement).closest('button,a,label')) {
        const target = near ?? sel;
        if (target !== null) { e.preventDefault(); open(target); }
      } else if (/^[1-9]$/.test(e.key) && +e.key <= n) open(+e.key - 1);
    };
    const up = (e: KeyboardEvent) => { const dir = MOVE[e.key]; if (dir) keys.current[dir] = false; };
    const blur = () => { keys.current = { l: false, r: false, u: false, d: false }; };
    window.addEventListener('keydown', k);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('keyup', up); window.removeEventListener('blur', blur); };
  }, [ego, sel, near, isOpen, open]);

  const point = (e: React.PointerEvent) => {
    const b = cv.current!.getBoundingClientRect();
    S.current.mx = ((e.clientX - b.left) / b.width) * VW; S.current.my = ((e.clientY - b.top) / b.height) * VH;
  };
  const line = item ? tr(item.cap, lang) : tr(ego.enter, lang);
  const prompt = sel === null && near !== null && !isOpen;

  return (
    <div className="gm-roomview">
      <div className={'gm-scene' + (labels ? ' labels' : '')} onPointerMove={point} onPointerDown={walkTo} onPointerLeave={() => { S.current.mx = -1; }}>
        <canvas ref={cv} width={VW} height={VH} role="img" aria-label={tr(ego.room, lang)} />
        <div className="gm-layer" style={{ opacity: isOpen ? 0 : 1 }}>
          {ego.items.map((it, i) => (
            <button
              key={it.id}
              ref={el => { hots.current[i] = el; }}
              className={'gm-hot' + (sel === i ? ' on' : '')}
              style={{ left: `${(it.x / VW) * 100}%`, top: `${((it.y + OY) / VH) * 100}%`, width: `${(it.w / VW) * 100}%`, height: `${(it.h / VH) * 100}%` }}
              onPointerEnter={() => pick(i)}
              onFocus={() => setSel(i)}
              onClick={() => open(i)}
              aria-label={`${i + 1}. ${tr(it.label, lang)}: ${tr(it.sub, lang)}`}
            >
              <span className="gm-pill" aria-hidden><b>{i + 1}</b>{tr(it.tag || it.sub, lang)}</span>
            </button>
          ))}
        </div>
        <div className="gm-sub" aria-live="polite"><b>{item ? tr(item.label, lang) : ego.name}{prompt && <span className="gm-presse"> · {tr(UI.pressE, lang)}</span>}</b><p>{line}</p></div>
      </div>

      <div className="gm-under">
        <p className="mono label gm-hint">{touch ? tr(UI.hintTouch, lang) : tr(UI.hint, lang)}</p>
        <label className="gm-toggle"><input type="checkbox" checked={labels} onChange={e => setLabels(e.target.checked)} /> {tr(HELP.labels, lang)}</label>
      </div>
      <nav className="gm-list" aria-label={tr(UI.inRoom, lang)}>
        {ego.items.map((it, i) => (
          <button key={it.id} className={sel === i ? 'on' : ''} onClick={() => open(i)} onMouseEnter={() => pick(i)}>
            <span className="mono">{i + 1} · {tr(it.sub, lang)}</span>
            <b>{tr(it.label, lang)}</b>
          </button>
        ))}
      </nav>
    </div>
  );
}
