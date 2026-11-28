'use client';
/* A full case study: problem → research → role → solution →
   architecture → decisions → results → screens. Sections with no
   documented information are simply not rendered. */
import React, { useEffect, useRef, useState } from 'react';
import { EGOS, tr, type Lang } from '@/data/game';
import { CASES_FULL, CASE_UI, caseById } from '@/data/cases';
import Diagram from './Diagram';
import Ending from './Ending';
import CountUp from './CountUp';
import { useReveal } from '@/lib/game/alive';
import { isStill } from '@/lib/game/motion';

function Shot({ src, w, h, alt, lang }: { src: string; w: number; h: number; alt: string; lang: Lang }) {
  const [ok, setOk] = useState(false);
  return (
    <figure className={'gm-shot' + (ok ? ' ok' : '')}>
      <a href={src} target="_blank" rel="noopener" aria-label={alt}>
        <span className="gm-shot-load" aria-hidden>{tr(CASE_UI.loading, lang)}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={w} height={h} alt={alt} loading="lazy" decoding="async" onLoad={() => setOk(true)} />
      </a>
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function CaseStudy({ id, lang, onBack, onCase }: { id: string; lang: Lang; onBack: () => void; onCase: (id: string) => void }) {
  const c = caseById(id);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { head.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, [id]);
  const root = useRef<HTMLElement>(null);
  useReveal(root, '.cs-sec, .cs-metrics > div, .cs-dec > div, .cs-table, .gm-shot, .gm-end', [id, lang]);
  if (!c) return null;
  const i = CASES_FULL.findIndex(x => x.id === id), prev = CASES_FULL[(i + CASES_FULL.length - 1) % CASES_FULL.length], next = CASES_FULL[(i + 1) % CASES_FULL.length];
  const ego = EGOS.find(e => e.id === c.ego);
  const T = (v: string | { en: string; es: string }) => (typeof v === 'string' ? v : tr(v, lang));
  const sections: [string, string][] = [
    ['problem', tr(CASE_UI.problem, lang)],
    ...(c.research ? [['research', tr(CASE_UI.research, lang)] as [string, string]] : []),
    ['role', tr(CASE_UI.contributions, lang)], ['solution', tr(CASE_UI.solution, lang)],
    ['architecture', tr(CASE_UI.architecture, lang)],
    ...(c.schema ? [['schema', tr(CASE_UI.schema, lang)] as [string, string]] : []),
    ...(c.api ? [['api', tr(CASE_UI.api, lang)] as [string, string]] : []),
    ['decisions', tr(CASE_UI.decisions, lang)],
    ['results', tr(CASE_UI.results, lang)],
    ...(c.next ? [['next', tr(CASE_UI.improve, lang)] as [string, string]] : []),
    ...(c.shots ? [['screens', tr(CASE_UI.screens, lang)] as [string, string]] : []),
  ];

  return (
    <article ref={root} className="cs" style={{ ['--ego' as string]: ego?.color }} aria-labelledby="cs-title">
      <header className="cs-hero">
        <button className="gm-x cs-back" onClick={onBack}>← {tr(CASE_UI.back, lang)}</button>
        <p className="cs-kicker">{tr(CASE_UI.caseStudy, lang)} · {tr(c.kicker, lang)}</p>
        <h1 id="cs-title" ref={head} tabIndex={-1}>{T(c.title)}</h1>
        <p className="cs-summary">{tr(c.summary, lang)}</p>
        <dl className="cs-meta">
          <div><dt>{tr(CASE_UI.role, lang)}</dt><dd>{tr(c.role, lang)}</dd></div>
          {c.team && <div><dt>{tr(CASE_UI.team, lang)}</dt><dd>{tr(c.team, lang)}</dd></div>}
          <div><dt>{tr(CASE_UI.year, lang)}</dt><dd>{c.year}</dd></div>
          {c.status && <div><dt>{tr(CASE_UI.status, lang)}</dt><dd>{tr(c.status, lang)}</dd></div>}
        </dl>
        <div className="cs-stack"><span className="k">{tr(CASE_UI.stack, lang)}</span><ul>{c.stack.map(s => <li key={s}>{s}</li>)}</ul></div>
        {c.links.length > 0 && (
          <p className="cs-links">{c.links.map(([k, u], n) => <a key={n} className="qv-btn" href={u} target="_blank" rel="noopener noreferrer">{T(k)} ↗</a>)}</p>
        )}
      </header>

      <nav className="cs-toc" aria-label={tr(CASE_UI.caseStudy, lang)}>
        {sections.map(([a, l]) => <a key={a} href={`#cs-${a}`} onClick={e => { e.preventDefault(); document.getElementById(`cs-${a}`)?.scrollIntoView({ behavior: isStill() ? 'auto' : 'smooth', block: 'start' }); }}>{l}</a>)}
      </nav>

      <section id="cs-problem" className="cs-sec">
        <h2>{tr(CASE_UI.problem, lang)}</h2>
        <p>{tr(c.problem, lang)}</p>
        <ul>{c.objectives.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
      </section>

      {c.research && (
        <section id="cs-research" className="cs-sec">
          <h2>{tr(CASE_UI.research, lang)}</h2>
          <p>{tr(c.research.intro, lang)}</p>
          <ul>{c.research.points.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
        </section>
      )}

      <div className="cs-two">
        <section id="cs-role" className="cs-sec">
          <h2>{tr(CASE_UI.contributions, lang)}</h2>
            {c.team && <p className="cs-note">{tr(CASE_UI.mine, lang)}: {tr(c.team, lang)}</p>}
          <ul>{c.contributions.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
        </section>
        <section id="cs-solution" className="cs-sec">
          <h2>{tr(CASE_UI.solution, lang)}</h2>
          <ul>{c.solution.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
        </section>
      </div>

      <section id="cs-architecture" className="cs-sec">
        <h2>{tr(CASE_UI.architecture, lang)}</h2>
        <p>{tr(c.architecture.intro, lang)}</p>
        <Diagram d={c.architecture.diagram} lang={lang} id={`dg-${c.id}`} />
        <ul>{c.architecture.details.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
      </section>

      {c.schema && (
        <section id="cs-schema" className="cs-sec">
          <h2>{tr(CASE_UI.schema, lang)}</h2>
          <p>{tr(c.schema.intro, lang)}</p>
          <div className="cs-schema">
            {c.schema.tables.map(t => (
              <div key={t.name} className="cs-table">
                <b>{t.name}</b>
                <table>
                  <tbody>
                    {t.cols.map(([n, ty, k, ref]) => (
                      <tr key={n}>
                        <td>{k && <span className={'cs-key k-' + k}>{k.toUpperCase()}</span>}{n}</td>
                        <td>{ty}{ref && <small> → {ref}</small>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </section>
      )}

      {c.api && (
        <section id="cs-api" className="cs-sec">
          <h2>{tr(CASE_UI.api, lang)}</h2>
          <p>{tr(c.api.intro, lang)}</p>
          {c.api.groups.map(g => (
            <div key={g.name} className="cs-apigroup">
              <h3>{g.name}</h3>
              <div className="cs-apiwrap">
                <table className="cs-api">
                  <tbody>
                    {g.eps.map(([m, path, d], n) => (
                      <tr key={n}><td><span className={'cs-m m-' + m.toLowerCase()}>{m}</span></td><td><code>{path}</code></td><td>{tr(d, lang)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          {c.api.sample && (
            <figure className="cs-code">
              <figcaption>{tr(c.api.sample.title, lang)}</figcaption>
              <pre><code>{c.api.sample.code}</code></pre>
            </figure>
          )}
        </section>
      )}

      <section id="cs-decisions" className="cs-sec">
        <h2>{tr(CASE_UI.decisions, lang)}</h2>
        <div className="cs-dec">
          {c.decisions.map((d, n) => (
            <div key={n}><b>{tr(d.d, lang)}</b><p><span className="k">{tr(CASE_UI.why, lang)}: </span>{tr(d.why, lang)}</p></div>
          ))}
        </div>
      </section>

      <section id="cs-results" className="cs-sec">
        <h2>{tr(CASE_UI.results, lang)}</h2>
        {c.status && !c.results.metrics && <p className="cs-pending">{tr(CASE_UI.pending, lang)}</p>}
        {c.results.metrics && (
          <dl className="cs-metrics">
            {c.results.metrics.map((m, n) => (
              <div key={n}><dt><CountUp text={m.v} /></dt><dd>{tr(m.k, lang)}{m.note && <small>{tr(m.note, lang)}</small>}</dd></div>
            ))}
          </dl>
        )}
        <ul>{c.results.points.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
        {c.note && <p className="cs-note">{tr(c.note, lang)}</p>}
      </section>

      {c.next && (
        <section id="cs-next" className="cs-sec">
          <h2>{tr(CASE_UI.improve, lang)}</h2>
          <ul>{c.next.map((o, n) => <li key={n}>{tr(o, lang)}</li>)}</ul>
        </section>
      )}

      {c.shots && (
        <section id="cs-screens" className="cs-sec">
          <h2>{tr(CASE_UI.screens, lang)}</h2>
          <div className="cs-shots">{c.shots.map(s => <Shot key={s.src} src={s.src} w={s.w} h={s.h} alt={tr(s.alt, lang)} lang={lang} />)}</div>
        </section>
      )}

      <nav className="cs-pn" aria-label={tr(CASE_UI.all, lang)}>
        <button className="gm-x" onClick={() => onCase(prev.id)}>← {tr(CASE_UI.prev, lang)}: {T(prev.title)}</button>
        <button className="gm-x" onClick={() => onCase(next.id)}>{tr(CASE_UI.next, lang)}: {T(next.title)} →</button>
      </nav>

      <Ending lang={lang} compact />
    </article>
  );
}
