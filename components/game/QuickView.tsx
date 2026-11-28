'use client';
/* Recruiter mode: the whole portfolio on one scannable, printable
   page. Same content as the game, no game. */
import React, { useMemo, useState } from 'react';
import { ALL_PROJECTS, BADGE, FEATURED, QUICK, TRACKS, tr, type Lang, type Track } from '@/data/game';

const EMAIL = 'elpidiomarquez0417@gmail.com';

export default function QuickView({ lang }: { lang: Lang }) {
  const [track, setTrack] = useState<Track | 'all'>('all');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ALL_PROJECTS.filter(({ p, track: t }) => {
      if (track !== 'all' && t !== track) return false;
      if (!needle) return true;
      const hay = [tr(p.t, 'en'), tr(p.t, 'es'), tr(p.d, lang), ...p.tags].join(' ').toLowerCase();
      return hay.includes(needle);
    });
  }, [track, q, lang]);

  return (
    <article className="qv">
      <header className="qv-hero">
        <div>
          <h1 className="serif"><em>Elpidio Márquez</em></h1>
          <p className="qv-role">{tr(QUICK.role, lang)}</p>
          <p className="qv-where mono">{tr(QUICK.where, lang)}</p>
        </div>
        <div className="qv-cta">
          <a className="qv-btn main" href={`mailto:${EMAIL}`}>{tr(QUICK.email, lang)}</a>
          <a className="qv-btn" href="https://www.linkedin.com/in/elpidio-guillermo-marquez-166bb3241/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="qv-btn" href="https://github.com/ElpidioG" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <button className="qv-btn" onClick={() => window.print()}>{tr(QUICK.print, lang)}</button>
          <span className="qv-mail mono">{EMAIL}</span>
        </div>
      </header>

      <p className="qv-lead">{tr(QUICK.lead, lang)}</p>
      <dl className="qv-facts">
        {QUICK.facts.map(f => <div key={f.k}><dt className="serif"><em>{f.k}</em></dt><dd>{tr(f.v, lang)}</dd></div>)}
        <div><dt className="serif"><em>{ALL_PROJECTS.length}</em></dt><dd>{tr(QUICK.projFact, lang)}</dd></div>
      </dl>

      <div className="qv-cols">
        <section>
          <h2 className="mono label">{tr(QUICK.edu, lang)}</h2>
          {QUICK.school.map((s, i) => (
            <div key={i} className="qv-row">
              <div className="qv-rh"><b>{tr(s.t, lang)}</b><span className="mono">{tr(s.when, lang)}</span></div>
              <span className="qv-sub">{s.where}</span>
            </div>
          ))}
          <h2 className="mono label">{tr(QUICK.exp, lang)}</h2>
          {QUICK.jobs.map((j, i) => (
            <div key={i} className="qv-row">
              <div className="qv-rh"><b>{tr(j.t, lang)}</b><span className="mono">{j.when}</span></div>
              <span className="qv-sub">{tr(j.where, lang)}</span>
              <p>{tr(j.d, lang)}</p>
            </div>
          ))}
        </section>
        <section>
          <h2 className="mono label">{tr(QUICK.skills, lang)}</h2>
          {QUICK.skillGroups.map((g, i) => (
            <div key={i} className="qv-skill"><b>{tr(g.k, lang)}</b><ul>{g.v.map(v => <li key={v}>{v}</li>)}</ul></div>
          ))}
        </section>
      </div>

      <section>
        <h2 className="mono label">{tr(QUICK.featured, lang)}</h2>
        <div className="qv-feat">
          {FEATURED.map((p, i) => (
            <div key={i} className="qv-card">
              <div className="qv-rh"><b>{tr(p.t, lang)}</b><span className="mono">{tr(p.y, lang)}</span></div>
              <p>{tr(p.d, lang)}</p>
              {p.m && <dl className="qv-m">{p.m.map(([k, v], n) => <div key={n}><dt>{v}</dt><dd>{tr(k, lang)}</dd></div>)}</dl>}
              <ul className="qv-tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
              {p.links && <p className="qv-links">{p.links.map(([k, u], n) => <a key={n} href={u} target={u.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer">{tr(k, lang)} ↗</a>)}</p>}
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="qv-ph">
          <h2 className="mono label">{tr(QUICK.projects, lang)} · {list.length} {tr(QUICK.count, lang)}</h2>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={tr(QUICK.search, lang)} aria-label={tr(QUICK.search, lang)} />
        </div>
        <div className="qv-filter" role="group" aria-label={tr(QUICK.projects, lang)}>
          {TRACKS.map(t => <button key={t.id} aria-pressed={track === t.id} onClick={() => setTrack(t.id)}>{tr(t.label, lang)}</button>)}
        </div>
        <ul className="qv-list">
          {list.map(({ p, track: t }, i) => (
            <li key={i}>
              <span className={'qv-track t-' + t}>{tr(QUICK.trackOf[t], lang)}</span>
              <div className="qv-li">
                <div className="qv-rh">
                  <b>{tr(p.t, lang)}</b>
                  <span className="mono">{tr(p.y, lang)}{p.badge ? ` · ${tr(BADGE[p.badge], lang)}` : ''}</span>
                </div>
                <p>{tr(p.d, lang)}</p>
                <div className="qv-meta">
                  <ul className="qv-tags">{p.tags.map(x => <li key={x}>{x}</li>)}</ul>
                  {p.links && <span className="qv-links">{p.links.map(([k, u], n) => <a key={n} href={u} target={u.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer">{tr(k, lang)} ↗</a>)}</span>}
                </div>
              </div>
            </li>
          ))}
          {!list.length && <li className="qv-none">{tr(QUICK.none, lang)}</li>}
        </ul>
      </section>
    </article>
  );
}
