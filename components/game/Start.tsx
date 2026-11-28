'use client';
/* Title screen: type a player name, then choose characters,
   or skip the game entirely with recruiter mode. */
import React, { useEffect, useRef, useState } from 'react';
import { EGOS, tr, type Lang } from '@/data/game';
import { CONTACT, START } from '@/data/profile';
import Bust from './Bust';
import { caseById } from '@/data/cases';
import { useNav } from './nav';

export const MAX_NAME = 12;
export const cleanName = (s: string) => s.replace(new RegExp('[^\\p{L}\\p{N} ._-]', 'gu'), '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);

/* Each letter is its own span so the title can ripple; screen readers get the whole word. */
const Wave = ({ text, from }: { text: string; from: number }) => (
  <span className="gm-wave" aria-label={text}>
    {Array.from(text).map((ch, i) => <span key={i} aria-hidden style={{ ['--i' as string]: from + i }}>{ch}</span>)}
  </span>
);

export default function Start({ lang, saved, onPlay, onPick, onQuick, sfx }: {
  lang: Lang; saved: string; onPlay: (name: string) => void; onPick: (i: number, name: string) => void; onQuick: () => void; sfx: (k: 'hover' | 'click') => void;
}) {
  const { openCase } = useNav();
  const [name, setName] = useState(saved);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { setName(saved); }, [saved]);
  useEffect(() => { if (window.matchMedia('(pointer: fine)').matches) input.current?.focus({ preventScroll: true }); }, []);

  const play = (n: string) => { sfx('click'); onPlay(cleanName(n)); };

  return (
    <section className="gm-ts" aria-labelledby="gm-ts-t">
      <div className="gm-ts-title">
        <p className="gm-ts-k mono">{tr(START.kicker, lang)}</p>
        <h1 id="gm-ts-t"><Wave text="Elpidio" from={0} /><br /><Wave text="Márquez" from={7} /></h1>
        <p className="gm-ts-sub">{tr(START.sub, lang)}</p>
        <p className="gm-ts-sub2">{tr(START.sub2, lang)}</p>
        <ul className="gm-ts-cast" aria-label={tr(START.cast, lang)}>
          {EGOS.map((e, i) => (
            <li key={e.id} style={{ ['--c' as string]: e.color, ['--i' as string]: i }}>
              <button
                type="button" title={tr(e.dimension, lang)}
                aria-label={`${e.name}: ${tr(e.tag, lang)}. ${tr(START.pickHint, lang)}`}
                onMouseEnter={() => sfx('hover')}
                onClick={() => { sfx('click'); onPick(i, cleanName(name)); }}
              >
                <Bust id={e.id} />
                <span className="nm">{e.name}</span>
                <span className="tg">{tr(e.tag, lang)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="gm-ts-howto">{tr(START.howto, lang)}</p>
      </div>

      <div className="gm-ts-menu">
        <form className="gm-ts-card gm-ts-new" onSubmit={ev => { ev.preventDefault(); play(name); }}>
          <h2>{tr(saved ? START.cont : START.newGame, lang)}</h2>
          <label htmlFor="gm-name">{tr(START.label, lang)}</label>
          <div className="gm-name-row">
            <span className="mono" aria-hidden>1P</span>
            <input
              ref={input} id="gm-name" type="text" size={1} value={name} maxLength={MAX_NAME}
              autoComplete="nickname" spellCheck={false} placeholder={tr(START.placeholder, lang)}
              onChange={ev => setName(ev.target.value.slice(0, MAX_NAME))} aria-describedby="gm-name-hint"
            />
          </div>
          <p id="gm-name-hint" className="gm-ts-hint">{tr(START.hint, lang)} · {name.length}/{MAX_NAME}</p>
          <div className="gm-ts-actions">
            <button type="submit" className="gm-ts-go" onMouseEnter={() => sfx('hover')}>
              <span className="blink" aria-hidden>▶</span> {tr(START.go, lang)}
            </button>
            <button type="button" className="gm-ts-guest" onClick={() => play('')} onMouseEnter={() => sfx('hover')}>{tr(START.guest, lang)}</button>
          </div>
        </form>

        <div className="gm-ts-card gm-ts-rec">
          <h2>{tr(START.recTitle, lang)}</h2>
          <p>{tr(START.recBody, lang)}</p>
          <ul>{START.recList.map((l, i) => <li key={i}>{tr(l, lang)}</li>)}</ul>
          <p className="gm-ts-feat">
            <span>{tr(START.featured, lang)}:</span>
            {['buygo', 'crudcxc', 'unapec'].map(id => { const c = caseById(id); return c ? <button key={id} type="button" onClick={() => { sfx('click'); openCase(id); }}>{typeof c.title === 'string' ? c.title : tr(c.title, lang)}</button> : null; })}
          </p>
          <div className="gm-ts-actions">
            <button className="gm-ts-go alt" onClick={() => { sfx('click'); onQuick(); }} onMouseEnter={() => sfx('hover')}>{tr(START.recGo, lang)} →</button>
            <a className="gm-ts-guest" href={CONTACT.resume} target="_blank" rel="noopener">{tr(START.resume, lang)}</a>
          </div>
        </div>
      </div>
      <p className="gm-ts-foot mono">{tr(START.foot, lang)}</p>
    </section>
  );
}
