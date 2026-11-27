'use client';
/* A bedroom you explore with light. The room is dark (except the
   human's sunny room); the cursor is a lamp. Hover anything that
   sparkles to read my note about it, click to walk over and look
   closer. */
import React, { useEffect, useRef, useState } from 'react';
import { tr, UI, type Ego, type Item, type Lang } from '@/data/game';
import { ROOMS, sprite, use, r } from '@/lib/game/draw';

const VW = 320, VH = 180, WW = 480;
const BG = new Map<string, HTMLCanvasElement>();

export default function Room({ ego, lang, isOpen, onOpen, sfx }: {
  ego: Ego; lang: Lang; isOpen: boolean; onOpen: (it: Item) => void; sfx: (k: 'hover' | 'click') => void;
}) {
  const cv = useRef<HTMLCanvasElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Item | null>(null);
  const [line, setLine] = useState(tr(ego.enter, lang));
  const [touch, setTouch] = useState(false);
  const S = useRef({ px: 72, tgt: null as number | null, pend: null as Item | null, dir: 1, walk: 0, cam: 0, mx: -1, my: -1, lx: 160, ly: 110, zoom: 0, zoomOn: null as Item | null, open: false, hover: null as Item | null });

  useEffect(() => { S.current.open = isOpen; if (!isOpen) S.current.zoomOn = null; }, [isOpen]);
  useEffect(() => { S.current.hover = hover; setLine(hover ? tr(hover.cap, lang) : tr(ego.enter, lang)); }, [hover, lang, ego]);
  useEffect(() => { setTouch(window.matchMedia('(hover: none)').matches); }, []);

  useEffect(() => {
    const c = cv.current!; const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false;
    const room = ROOMS[ego.id];
    if (!BG.has(ego.id)) { const b = document.createElement('canvas'); b.width = WW; b.height = VH; use(b.getContext('2d')!); room.bg(); BG.set(ego.id, b); }
    const bg = BG.get(ego.id)!;
    const spr = [sprite(ego.id, false), sprite(ego.id, true)];
    const dk = document.createElement('canvas'); dk.width = VW; dk.height = VH; const dctx = dk.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = S.current; s.px = 72; s.tgt = null; s.pend = null; s.zoom = 0; s.zoomOn = null; s.cam = 0;
    let raf = 0;

    const loop = (now: number) => {
      const t = reduced ? 0 : now;
      // walking
      let v = 0;
      if (s.tgt !== null) {
        if (Math.abs(s.tgt - s.px) < 1.8) {
          s.px = s.tgt; s.tgt = null;
          if (s.pend) { s.zoomOn = s.pend; s.pend = null; }
        } else v = Math.sign(s.tgt - s.px);
      }
      if (v) { s.px += v * 1.8; s.dir = v; s.walk++; } else s.walk = 0;
      // camera: follow the walker, lean toward the cursor
      const lean = s.mx >= 0 ? (s.mx - VW / 2) * 0.35 : 0;
      const want = Math.max(0, Math.min(WW - VW, s.px - VW / 2 + lean));
      s.cam += (want - s.cam) * 0.08;
      // zoom in toward the chosen object, then open it
      const zt = s.zoomOn || s.open ? 1 : 0;
      s.zoom += (zt - s.zoom) * 0.14;
      if (s.zoomOn && !s.open && s.zoom > 0.9) { const it = s.zoomOn; s.open = true; onOpen(it); }
      const focus = s.zoomOn;
      const sc = 1 + s.zoom * 0.9;
      const fx = focus ? focus.x + focus.w / 2 - s.cam : VW / 2, fy = focus ? focus.y + focus.h / 2 : VH / 2;

      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, VW, VH);
      ctx.translate(fx, fy); ctx.scale(sc, sc); ctx.translate(-fx, -fy);
      ctx.translate(-Math.round(s.cam), 0);
      use(ctx);
      ctx.drawImage(bg, 0, 0);
      room.anim(t);
      // the alter ego
      const frame = spr[s.walk && (s.walk >> 3) & 1 ? 1 : 0], bob = s.walk ? 0 : ((t / 480) | 0) % 2;
      r(s.px - 13, 164, 26, 3, 'rgba(0,0,0,.28)');
      ctx.save();
      if (s.dir < 0) { ctx.translate(Math.round(s.px), 0); ctx.scale(-1, 1); ctx.drawImage(frame, -20, 113 + bob, 40, 52); }
      else ctx.drawImage(frame, Math.round(s.px) - 20, 113 + bob, 40, 52);
      ctx.restore();

      // darkness with light holes
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const lightX = s.mx >= 0 ? s.mx : s.px - s.cam, lightY = s.mx >= 0 ? s.my : 120;
      s.lx += (lightX - s.lx) * 0.25; s.ly += (lightY - s.ly) * 0.25;
      if (room.dark > 0.05) {
        dctx.globalCompositeOperation = 'source-over'; dctx.clearRect(0, 0, VW, VH);
        dctx.fillStyle = `rgba(6,3,12,${room.dark * (1 - s.zoom * 0.7)})`; dctx.fillRect(0, 0, VW, VH);
        dctx.globalCompositeOperation = 'destination-out';
        const hole = (x: number, y: number, rad: number, a: number) => { const g = dctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(0.55, `rgba(0,0,0,${a * 0.75})`); g.addColorStop(1, 'rgba(0,0,0,0)'); dctx.fillStyle = g; dctx.fillRect(x - rad, y - rad, rad * 2, rad * 2); };
        hole(s.lx, s.ly, 74, 1);
        hole(s.px - s.cam, 135, 34, 0.55);
        const h = s.hover; if (h) hole(h.x + h.w / 2 - s.cam, h.y + h.h / 2, Math.max(h.w, h.h) * 0.75, 0.9);
        ctx.drawImage(dk, 0, 0);
      }
      ctx.globalCompositeOperation = 'lighter';
      const lg = ctx.createRadialGradient(s.lx, s.ly, 0, s.lx, s.ly, 80); lg.addColorStop(0, room.light); lg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, VW, VH);
      ctx.globalCompositeOperation = 'source-over';
      // sparkles over every inspectable thing
      if (s.zoom < 0.3) ego.items.forEach((it, i) => {
        const x = Math.round(it.x + it.w / 2 - s.cam), y = Math.max(5, it.y - 7);
        if (x < -4 || x > VW + 4) return;
        const on = s.hover === it, ph = (t / 260 + i * 1.7) % 6, k = on ? 3 : ph < 1 ? 3 : ph < 2 ? 2 : 1;
        const col = on ? '#ffd98a' : 'rgba(255,240,200,.9)';
        r(x, y - k, 1, k * 2 + 1, col); r(x - k, y, k * 2 + 1, 1, col);
        if (on) { r(x - 1, y - 1, 3, 3, col); }
      });
      r(0, 0, VW, VH, room.tint);
      if (room.scan) for (let y = 0; y < VH; y += 2) r(0, y, VW, 1, 'rgba(0,0,0,.12)');
      const vg = ctx.createRadialGradient(VW / 2, VH / 2, 70, VW / 2, VH / 2, 200); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);

      // keep the HTML hotspots and the tag glued to the world
      if (layer.current) { layer.current.style.transform = `translateX(${(-s.cam / WW) * 100}%)`; layer.current.style.opacity = s.zoom > 0.15 ? '0' : '1'; layer.current.style.pointerEvents = s.zoom > 0.15 ? 'none' : 'auto'; }
      if (tag.current && s.hover) {
        const h = s.hover, x = ((h.x + h.w / 2 - s.cam) / VW) * 100, y = (Math.max(14, h.y) / VH) * 100;
        tag.current.style.left = `${Math.max(12, Math.min(88, x))}%`; tag.current.style.top = `${y}%`; tag.current.style.opacity = s.zoom > 0.15 ? '0' : '1';
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ego.id]);

  const goTo = (it: Item) => {
    const s = S.current; sfx('click'); setHover(it);
    const c = Math.max(26, Math.min(470, it.x + it.w / 2));
    s.dir = c >= s.px ? 1 : -1;
    if (Math.abs(s.px - c) < it.w / 2 + 14) { s.zoomOn = it; return; }
    s.tgt = c; s.pend = it;
  };
  const point = (e: React.PointerEvent) => {
    const b = cv.current!.getBoundingClientRect();
    S.current.mx = ((e.clientX - b.left) / b.width) * VW; S.current.my = ((e.clientY - b.top) / b.height) * VH;
  };
  const floor = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('.gm-hot')) return;
    const b = cv.current!.getBoundingClientRect(), wx = ((e.clientX - b.left) / b.width) * VW + S.current.cam;
    S.current.tgt = Math.max(26, Math.min(470, wx)); S.current.pend = null;
  };
  const keys = (e: React.KeyboardEvent, i: number) => {
    const n = ego.items.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const j = (i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
      (layer.current?.children[j] as HTMLElement | undefined)?.focus();
    }
  };

  return (
    <div className="gm-roomview">
      <div className="gm-scene" onPointerMove={point} onPointerLeave={() => { S.current.mx = -1; }} onPointerDown={floor}>
        <canvas ref={cv} width={VW} height={VH} role="img" aria-label={tr(ego.room, lang)} />
        <div className="gm-layer" ref={layer}>
          {ego.items.map((it, i) => (
            <button
              key={it.id}
              className="gm-hot"
              style={{ left: `${(it.x / WW) * 100}%`, top: `${(it.y / VH) * 100}%`, width: `${(it.w / WW) * 100}%`, height: `${(it.h / VH) * 100}%` }}
              onPointerEnter={() => { setHover(it); sfx('hover'); const s = S.current; s.dir = it.x + it.w / 2 >= s.px ? 1 : -1; }}
              onPointerLeave={() => setHover(h => (h === it ? null : h))}
              onFocus={() => { setHover(it); const s = S.current; s.tgt = Math.max(26, Math.min(470, it.x + it.w / 2)); s.pend = null; }}
              onBlur={() => setHover(h => (h === it ? null : h))}
              onClick={() => goTo(it)}
              onKeyDown={e => keys(e, i)}
              aria-label={`${tr(it.label, lang)}: ${tr(it.sub, lang)}`}
            />
          ))}
        </div>
        <div className="gm-tag" ref={tag} hidden={!hover} aria-hidden>
          <b className="serif"><em>{hover && tr(hover.label, lang)}</em></b>
          <span className="mono">{hover && tr(hover.sub, lang)}</span>
        </div>
        <p className="gm-sub" aria-live="polite"><span>{line}</span></p>
      </div>
      <p className="mono label gm-hint">{tr(touch ? UI.hintTouch : UI.hint, lang)}</p>
      <nav className="gm-list" aria-label={tr(UI.inRoom, lang)}>
        {ego.items.map(it => (
          <button key={it.id} onClick={() => goTo(it)} onMouseEnter={() => setHover(it)} onMouseLeave={() => setHover(null)}>
            <span className="mono">{tr(it.sub, lang)}</span>
            <b>{tr(it.label, lang)}</b>
          </button>
        ))}
      </nav>
    </div>
  );
}
