'use client';
/* A bedroom you explore. The whole room is always in view, every
   object is labelled, and a click opens it right away while the
   character walks over. Keyboard: ← → pick, Enter open, 1–6 jump.
   The cursor still carries a soft lamp for atmosphere. */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EGOS, HELP, tr, UI, type Ego, type Item, type Lang } from '@/data/game';
import { ROOMS, sprite, use, r, roomBg } from '@/lib/game/draw';

const VW = 480, VH = 180;

export default function Room({ ego, lang, isOpen, onOpen, onSwitch, sfx }: {
  ego: Ego; lang: Lang; isOpen: boolean; onOpen: (it: Item) => void; onSwitch: (id: string) => void; sfx: (k: 'hover' | 'click') => void;
}) {
  const cv = useRef<HTMLCanvasElement>(null);
  const hots = useRef<(HTMLButtonElement | null)[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [labels, setLabels] = useState(true);
  const [touch, setTouch] = useState(false);
  const S = useRef({ px: 72, tgt: null as number | null, dir: 1, walk: 0, mx: -1, my: -1, lx: 240, ly: 110, zoom: 0, zoomOn: null as Item | null, open: false, sel: null as Item | null });
  const item = sel === null ? null : ego.items[sel];

  useEffect(() => { S.current.open = isOpen; if (!isOpen) S.current.zoomOn = null; }, [isOpen]);
  useEffect(() => { S.current.sel = item; }, [item]);
  useEffect(() => { setTouch(window.matchMedia('(hover: none)').matches); try { setLabels(localStorage.getItem('em-labels') !== 'off'); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem('em-labels', labels ? 'on' : 'off'); } catch {} }, [labels]);

  useEffect(() => {
    const c = cv.current!; const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false;
    const room = ROOMS[ego.id], bg = roomBg(ego.id);
    const spr = [sprite(ego.id, false), sprite(ego.id, true)];
    const dk = document.createElement('canvas'); dk.width = VW; dk.height = VH; const dctx = dk.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = S.current; s.px = 72; s.tgt = null; s.zoom = 0; s.zoomOn = null;
    let raf = 0;
    const loop = (now: number) => {
      const t = reduced ? 0 : now;
      let v = 0;
      if (s.tgt !== null) { if (Math.abs(s.tgt - s.px) < 2.2) { s.px = s.tgt; s.tgt = null; } else v = Math.sign(s.tgt - s.px); }
      if (v) { s.px += v * 2.2; s.dir = v; s.walk++; } else s.walk = 0;
      const zt = s.zoomOn || s.open ? 1 : 0;
      s.zoom += (zt - s.zoom) * (reduced ? 1 : 0.22);
      if (s.zoomOn && !s.open && s.zoom > 0.85) { const it = s.zoomOn; s.open = true; onOpen(it); }
      const f = s.zoomOn, sc = 1 + s.zoom * 0.6;
      const fx = f ? f.x + f.w / 2 : VW / 2, fy = f ? f.y + f.h / 2 : VH / 2;

      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, VW, VH);
      ctx.translate(fx, fy); ctx.scale(sc, sc); ctx.translate(-fx, -fy);
      use(ctx); ctx.drawImage(bg, 0, 0); room.anim(t);
      const frame = spr[s.walk && (s.walk >> 3) & 1 ? 1 : 0], bob = s.walk ? 0 : ((t / 480) | 0) % 2;
      r(s.px - 13, 164, 26, 3, 'rgba(0,0,0,.28)');
      ctx.save();
      if (s.dir < 0) { ctx.translate(Math.round(s.px), 0); ctx.scale(-1, 1); ctx.drawImage(frame, -20, 113 + bob, 40, 52); }
      else ctx.drawImage(frame, Math.round(s.px) - 20, 113 + bob, 40, 52);
      ctx.restore();
      // highlight ring on the picked object
      const h = s.sel;
      if (h && s.zoom < 0.2) { const p = ((t / 500) | 0) % 2; ctx.strokeStyle = p ? 'rgba(255,217,138,.9)' : 'rgba(255,217,138,.55)'; ctx.lineWidth = 1; ctx.strokeRect(h.x - 3.5, h.y - 3.5, h.w + 7, h.h + 7); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      // soft lamp: atmosphere only, never hides anything important
      s.lx += ((s.mx >= 0 ? s.mx : s.px) - s.lx) * 0.25; s.ly += ((s.mx >= 0 ? s.my : 120) - s.ly) * 0.25;
      if (room.dark > 0.05) {
        dctx.globalCompositeOperation = 'source-over'; dctx.clearRect(0, 0, VW, VH);
        dctx.fillStyle = `rgba(6,3,12,${room.dark * 0.55 * (1 - s.zoom)})`; dctx.fillRect(0, 0, VW, VH);
        dctx.globalCompositeOperation = 'destination-out';
        const hole = (x: number, y: number, rad: number, a: number) => { const g = dctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); dctx.fillStyle = g; dctx.fillRect(x - rad, y - rad, rad * 2, rad * 2); };
        hole(s.lx, s.ly, 90, 1);
        if (h) hole(h.x + h.w / 2, h.y + h.h / 2, Math.max(h.w, h.h), 1);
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

  const open = useCallback((i: number) => {
    const it = ego.items[i], s = S.current; if (!it || s.open || s.zoomOn) return;
    sfx('click'); setSel(i);
    const c = Math.max(26, Math.min(VW - 26, it.x + it.w / 2));
    s.dir = c >= s.px ? 1 : -1; s.tgt = c; s.zoomOn = it;
  }, [ego, sfx]);
  const pick = useCallback((i: number) => {
    const s = S.current, it = ego.items[i]; setSel(i); sfx('hover');
    s.dir = it.x + it.w / 2 >= s.px ? 1 : -1;
  }, [ego, sfx]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (isOpen || (e.target as HTMLElement).closest('input,textarea')) return;
      const n = ego.items.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const j = sel === null ? (e.key === 'ArrowRight' ? 0 : n - 1) : (sel + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
        pick(j); hots.current[j]?.focus({ preventScroll: true });
      } else if ((e.key === 'Enter' || e.key === ' ') && sel !== null && !(e.target as HTMLElement).closest('button,a')) { e.preventDefault(); open(sel); }
      else if (/^[1-9]$/.test(e.key) && +e.key <= n) open(+e.key - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [ego, sel, isOpen, open, pick]);

  const point = (e: React.PointerEvent) => {
    const b = cv.current!.getBoundingClientRect();
    S.current.mx = ((e.clientX - b.left) / b.width) * VW; S.current.my = ((e.clientY - b.top) / b.height) * VH;
  };
  const line = item ? tr(item.cap, lang) : tr(ego.enter, lang);

  return (
    <div className="gm-roomview">
      <nav className="gm-rooms" aria-label={tr(HELP.rooms, lang)}>
        {EGOS.map(g => (
          <button key={g.id} aria-current={g.id === ego.id ? 'page' : undefined} onClick={() => g.id !== ego.id && onSwitch(g.id)} style={{ ['--c' as string]: g.color }}>
            <i aria-hidden /> {tr(g.room, lang)}
          </button>
        ))}
        <label className="gm-toggle"><input type="checkbox" checked={labels} onChange={e => setLabels(e.target.checked)} /> {tr(HELP.labels, lang)}</label>
      </nav>

      <div className={'gm-scene' + (labels ? ' labels' : '')} onPointerMove={point} onPointerLeave={() => { S.current.mx = -1; }}>
        <canvas ref={cv} width={VW} height={VH} role="img" aria-label={tr(ego.room, lang)} />
        <div className="gm-layer" style={{ opacity: isOpen ? 0 : 1 }}>
          {ego.items.map((it, i) => (
            <button
              key={it.id}
              ref={el => { hots.current[i] = el; }}
              className={'gm-hot' + (sel === i ? ' on' : '')}
              style={{ left: `${(it.x / VW) * 100}%`, top: `${(it.y / VH) * 100}%`, width: `${(it.w / VW) * 100}%`, height: `${(it.h / VH) * 100}%` }}
              onPointerEnter={() => pick(i)}
              onFocus={() => setSel(i)}
              onClick={() => open(i)}
              aria-label={`${i + 1}. ${tr(it.label, lang)}: ${tr(it.sub, lang)}`}
            >
              <span className="gm-pill" aria-hidden><b>{i + 1}</b>{tr(it.sub, lang)}</span>
            </button>
          ))}
        </div>
        <p className="gm-sub" aria-live="polite"><span>{line}</span></p>
      </div>

      <p className="mono label gm-hint">{touch ? tr(UI.hintTouch, lang) : tr(HELP.keys, lang)}</p>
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
