'use client';
/* Recruiter mode: the whole profile on one page, readable in about
   30 seconds. Same content as the game, no game. Printable. */
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ALL_PROJECTS, BADGE, QUICK, TRACKS, tr, type Lang, type Track } from '@/data/game';
import { CASE_UI, casesForRecruiters } from '@/data/cases';
import { BEYOND, CONTACT, SUMMARY } from '@/data/profile';
import Ending from './Ending';
import CountUp from './CountUp';
import { useReveal, useScrollSpy } from '@/lib/game/alive';
import { isStill } from '@/lib/game/motion';

const UI = {
  resume: { en: 'Download resume (PDF)', es: 'Descargar CV (PDF)' },
  print: { en: 'Print this page', es: 'Imprimir esta página' },
  jump: { en: 'On this page', es: 'En esta página' },
};

export default function QuickView({ lang, onCase }: { lang: Lang; onCase: (id: string) => void }) {
  const [track, setTrack] = useState<Track | 'all'>('all');
  const [q, setQ] = useState('');
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { head.current?.focus({ preventScroll: true }); }, []);
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ALL_PROJECTS.filter(({ p, track: t }) => {
      if (track !== 'all' && t !== track) return false;
      if (!needle) return true;
      return [tr(p.t, 'en'), tr(p.t, 'es'), tr(p.d, lang), ...p.tags].join(' ').toLowerCase().includes(needle);
    });
  }, [track, q, lang]);
  const T = (v: string | { en: string; es: string }) => (typeof v === 'string' ? v : tr(v, lang));
  const jumps: [string, { en: string; es: string }][] = [
    ['qv-summary', SUMMARY.title], ['qv-exp', QUICK.exp], ['qv-skills', QUICK.skills], ['qv-edu', QUICK.edu], ['qv-cases', QUICK.featured],
    ['qv-all', QUICK.projects], ['qv-beyond', BEYOND.title], ['gm-end-t', { en: 'Contact', es: 'Contacto' }],
  ];

  // filtering: the list grows or shrinks smoothly instead of snapping
  const listRef = useRef<HTMLUListElement>(null);
  const prevH = useRef(0);
  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const h = el.offsetHeight;
    if (prevH.current && prevH.current !== h && !isStill() && el.animate) {
      el.animate([{ height: `${prevH.current}px`, overflow: 'hidden' }, { height: `${h}px`, overflow: 'hidden' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
    prevH.current = h;
  }, [list]);
  const root = useRef<HTMLElement>(null);
  useReveal(root, ':scope > section, .qv-stack > section, .qv-card, .qv-facts > div, .qv-beyond dl > div, .gm-end', [lang]);
  const spy = useScrollSpy(jumps.map(j => j[0]));
  return (
    <article ref={root} className="qv" aria-labelledby="qv-name">
      <header className="qv-hero">
        <h1 id="qv-name" ref={head} tabIndex={-1}>Elpidio Márquez</h1>
        <p className="qv-role">{tr(QUICK.role, lang)}</p>
        <p className="qv-where">{tr(CONTACT.location, lang)}</p>
        <div className="qv-cta">
          <a className="qv-btn main" href={CONTACT.resume} target="_blank" rel="noopener">{tr(UI.resume, lang)}</a>
          <a className="qv-btn" href={`mailto:${CONTACT.email}`}>{tr(QUICK.email, lang)}</a>
          <a className="qv-btn" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="qv-btn" href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <button className="qv-btn" onClick={() => window.print()}>{tr(UI.print, lang)}</button>
          <span className="qv-mail">{CONTACT.email}</span>
        </div>
      </header>

      <nav className="qv-jump" aria-label={tr(UI.jump, lang)}>
        {jumps.map(([id, l]) => <a key={id} href={`#${id}`} aria-current={spy === id ? 'location' : undefined} onClick={e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: isStill() ? 'auto' : 'smooth', block: 'start' }); }}>{tr(l, lang)}</a>)}
      </nav>

      <section id="qv-summary" className="qv-box" aria-labelledby="qv-summary-h">
        <h2 id="qv-summary-h">{tr(SUMMARY.title, lang)}</h2>
        <ul className="qv-points">{SUMMARY.points.map((p, i) => <li key={i}>{tr(p, lang)}</li>)}</ul>
        <dl className="qv-facts">
          {QUICK.facts.map(f => <div key={f.k}><dt><CountUp text={f.k} /></dt><dd>{tr(f.v, lang)}</dd></div>)}
        </dl>
      </section>

      <div className="qv-cols">
        <div className="qv-stack">
          <section id="qv-exp" aria-labelledby="qv-exp-h">
            <h2 id="qv-exp-h">{tr(QUICK.exp, lang)}</h2>
            {QUICK.jobs.map((j, i) => (
              <div key={i} className="qv-row">
                <div className="qv-rh"><b>{tr(j.t, lang)}</b><span>{tr(j.when, lang)}</span></div>
                <span className="qv-sub">{tr(j.where, lang)}</span>
                <ul className="qv-bul">{j.d.map((d, n) => <li key={n}>{tr(d, lang)}</li>)}</ul>
              </div>
            ))}
          </section>
        </div>
        <div className="qv-stack">
          <section id="qv-skills" aria-labelledby="qv-skills-h">
            <h2 id="qv-skills-h">{tr(QUICK.skills, lang)}</h2>
            {QUICK.skillGroups.map((g, i) => (
              <div key={i} className="qv-skill"><b>{tr(g.k, lang)}</b><ul>{g.v.map(v => <li key={v}>{v}</li>)}</ul></div>
            ))}
          </section>
          <section id="qv-certs" aria-labelledby="qv-certs-h">
            <h2 id="qv-certs-h">{tr(QUICK.certs, lang)}</h2>
            <ul className="qv-bul qv-certs">{QUICK.certList.map(c => <li key={c}>{c}</li>)}</ul>
          </section>
        </div>
      </div>
      <section id="qv-edu" className="qv-edu" aria-labelledby="qv-edu-h">
        <h2 id="qv-edu-h">{tr(QUICK.edu, lang)}</h2>
        {QUICK.school.map((s, i) => (
          <div key={i} className="qv-row">
        <div className="qv-rh"><b>{tr(s.t, lang)}</b><span>{tr(s.when, lang)}</span></div>
        <span className="qv-sub">{tr(s.where, lang)}</span>
          </div>
        ))}
      </section>

      <section id="qv-cases" aria-labelledby="qv-cases-h">
        <h2 id="qv-cases-h">{tr(QUICK.featured, lang)}</h2>
        <div className="qv-feat">
          {casesForRecruiters().map(c => (
            <div key={c.id} className="qv-card">
              <div className="qv-rh"><b>{T(c.title)}</b><span>{c.year}</span></div>
              <span className="qv-sub">{tr(c.kicker, lang)}</span>
              <p>{tr(c.summary, lang)}</p>
              <ul className="qv-tags">{c.stack.slice(0, 5).map(t => <li key={t}>{t}</li>)}</ul>
              <p className="qv-links">
                <button className="qv-btn main" onClick={() => onCase(c.id)}>{tr(CASE_UI.read, lang)} →</button>
                {c.links.map(([k, u], n) => <a key={n} href={u} target="_blank" rel="noopener noreferrer">{T(k)} ↗</a>)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="qv-all" aria-labelledby="qv-all-h">
        <div className="qv-ph">
          <h2 id="qv-all-h">{tr(QUICK.projects, lang)} · <span aria-live="polite">{list.length} {tr(QUICK.count, lang)}</span></h2>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={tr(QUICK.search, lang)} aria-label={tr(QUICK.search, lang)} />
        </div>
        <div className="qv-filter" role="group" aria-label={tr(QUICK.projects, lang)}>
          {TRACKS.map(t => <button key={t.id} aria-pressed={track === t.id} onClick={() => setTrack(t.id)}>{tr(t.label, lang)}</button>)}
        </div>
        <ul className="qv-list" ref={listRef}>
          {list.map(({ p, track: t }, i) => (
            <li key={`${t}-${tr(p.t, 'en')}`} style={{ ['--n' as string]: Math.min(i, 12) }}>
              <span className={'qv-track t-' + t}>{tr(QUICK.trackOf[t], lang)}</span>
              <div className="qv-li">
                <div className="qv-rh"><b>{T(p.t)}</b><span>{T(p.y)}{p.badge ? ` · ${tr(BADGE[p.badge], lang)}` : ''}</span></div>
                <p>{tr(p.d, lang)}</p>
                <div className="qv-meta">
                  <ul className="qv-tags">{p.tags.map(x => <li key={x}>{x}</li>)}</ul>
                  <span className="qv-links">
                    {p.caseId && <button className="qv-linkbtn" onClick={() => onCase(p.caseId!)}>{tr(CASE_UI.caseStudy, lang)} →</button>}
                    {p.links?.map(([k, u], n) => <a key={n} href={u} target="_blank" rel="noopener noreferrer">{T(k)} ↗</a>)}
                  </span>
                </div>
              </div>
            </li>
          ))}
          {!list.length && <li className="qv-none">{tr(QUICK.none, lang)}</li>}
        </ul>
      </section>

      <section id="qv-beyond" className="qv-beyond" aria-labelledby="qv-beyond-h">
        <h2 id="qv-beyond-h">{tr(BEYOND.title, lang)}</h2>
        <p className="qv-sub">{tr(BEYOND.intro, lang)}</p>
        <dl>{BEYOND.items.map((b, i) => <div key={i}><dt>{tr(b.k, lang)}</dt><dd>{tr(b.v, lang)}</dd></div>)}</dl>
      </section>

      <Ending lang={lang} />
    </article>
  );
}
