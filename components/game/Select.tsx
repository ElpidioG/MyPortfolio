'use client';
/* "Who am I today?" — the four alter egos orbit Elpidio's
   pixelated memoji like planets in his galaxy. */
import React, { useEffect, useRef, useState } from 'react';
import { EGOS, UI, tr, type Lang } from '@/data/game';
import { sprite } from '@/lib/game/draw';
import Portrait from './Portrait';

function Sprite({ id, big }: { id: (typeof EGOS)[number]['id']; big?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const c = ref.current; if (c) c.getContext('2d')!.drawImage(sprite(id, false), 0, 0); }, [id]);
  return <canvas ref={ref} width={20} height={26} className={big ? 'gm-spr big' : 'gm-spr'} aria-hidden />;
}

export default function Select({ lang, cur, setCur, onEnter, sfx }: {
  lang: Lang; cur: number; setCur: (i: number) => void; onEnter: (i: number) => void; sfx: (k: 'hover' | 'click') => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const ring = useRef<HTMLDivElement>(null);
  const base = useRef(Math.PI / 2 - cur * (Math.PI / 2));
  const target = useRef(base.current);
  const [diving, setDiving] = useState(false);

  useEffect(() => {
    // rotate the shortest way so `cur` lands at the front (bottom)
    const want = Math.PI / 2 - cur * (Math.PI / 2);
    let d = want - target.current;
    d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    target.current += d;
  }, [cur]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      base.current += (target.current - base.current) * 0.12;
      const el = stage.current;
      if (el) {
        const w = el.clientWidth, h = el.clientHeight, rx = Math.min(w * 0.42, 400), ry = Math.min(h * 0.34, rx * 0.36);
        if (ring.current) { ring.current.style.width = `${rx * 2}px`; ring.current.style.height = `${ry * 2}px`; }
        items.current.forEach((b, i) => {
          if (!b) return;
          const a = base.current + i * (Math.PI / 2), depth = (Math.sin(a) + 1) / 2;
          const x = w / 2 + Math.cos(a) * rx, y = h * 0.5 + Math.sin(a) * ry;
          b.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.55 + depth * 0.65})`;
          b.style.opacity = String(0.35 + depth * 0.65);
          b.style.zIndex = String(depth > 0.55 ? 6 : 2);
          b.style.filter = depth > 0.8 ? 'none' : `saturate(${0.4 + depth}) brightness(${0.6 + depth * 0.4})`;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { setCur((cur + 1) % 4); sfx('hover'); }
      else if (e.key === 'ArrowLeft') { setCur((cur + 3) % 4); sfx('hover'); }
      else if (e.key === 'Enter' && !(e.target as HTMLElement).closest('button,a')) go(cur);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const go = (i: number) => {
    sfx('click'); setDiving(true);
    setTimeout(() => onEnter(i), 520);
  };
  const e = EGOS[cur];

  return (
    <section className={'gm-select' + (diving ? ' diving' : '')} style={{ ['--ego' as string]: e.color }}>
      <div className="gm-sel-head">
        <h1 className="serif"><em>{tr(UI.title, lang)}</em></h1>
        <p>{tr(UI.intro, lang)}</p>
      </div>

      <div className="gm-orbit" ref={stage}>
        <div className="gm-ring" ref={ring} aria-hidden />
        <Portrait ego={e.id} className="gm-hero" label={`Elpidio as ${e.name}`} />
        {EGOS.map((g, i) => (
          <button
            key={g.id}
            ref={el => { items.current[i] = el; }}
            className={'gm-planet' + (i === cur ? ' on' : '')}
            style={{ ['--c' as string]: g.color }}
            onClick={() => (i === cur ? go(i) : (setCur(i), sfx('hover')))}
            onMouseEnter={() => sfx('hover')}
            aria-pressed={i === cur}
            aria-label={`${g.name}, ${tr(g.role, lang)}`}
          >
            <Sprite id={g.id} />
            <span className="mono">{g.num}</span>
          </button>
        ))}
      </div>

      <div className="gm-sel-foot" aria-live="polite">
        <div className="gm-who">
          <span className="mono label">{e.num} / 04 · {tr(e.role, lang)}</span>
          <h2 className="serif"><em>{e.name}</em></h2>
          <p className="gm-quote">“{tr(e.hover, lang)}”</p>
        </div>
        <button className="gm-go" onClick={() => go(cur)}>
          {lang === 'en' ? <>{tr(UI.enter, lang)} {e.name}{tr(UI.room, lang)}</> : <>{tr(UI.enter, lang)} {e.name}</>}
          <span aria-hidden>→</span>
        </button>
        <span className="mono label gm-keys">{tr(UI.rotate, lang)}</span>
      </div>
    </section>
  );
}
