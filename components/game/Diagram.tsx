'use client';
/* Architecture diagram in the 16-bit window style. Boxes and arrows
   are SVG; a plain-text version is provided for screen readers. */
import React from 'react';
import { tr, type Lang } from '@/data/game';
import type { Diagram as D } from '@/data/cases';

const BW = 230, BH = 74;
const fit = (s: string, px: number) => (s.length * px > BW - 20 ? { textLength: BW - 20, lengthAdjust: 'spacingAndGlyphs' as const } : {});
const FILL: Record<string, string> = { person: '#2a2f5e', client: '#1f6f66', server: '#3b3f8a', data: '#6a4a1f', ext: '#7a2f45', ci: '#2f5a2a' };

export default function Diagram({ d, lang, id }: { d: D; lang: Lang; id: string }) {
  const byId = Object.fromEntries(d.nodes.map(n => [n.id, n]));
  const t = (v: unknown) => (typeof v === 'string' ? v : v ? tr(v as never, lang) : '');
  // point where the line from a to b leaves a's box
  const edgePoint = (ax: number, ay: number, bx: number, by: number) => {
    const dx = bx - ax, dy = by - ay;
    const sx = Math.abs(dx) / (BW / 2 + 8), sy = Math.abs(dy) / (BH / 2 + 8);
    const s = Math.max(sx, sy) || 1;
    return [ax + dx / s, ay + dy / s];
  };
  return (
    <figure className="gm-diagram">
      <svg viewBox={`0 0 1000 ${d.h}`} role="img" aria-labelledby={`${id}-t ${id}-d`} preserveAspectRatio="xMidYMid meet">
        <title id={`${id}-t`}>{tr(d.title, lang)}</title>
        <desc id={`${id}-d`}>
          {d.edges.map(([a, b, l]) => `${t(byId[a].label)} → ${t(byId[b].label)}${l ? ` (${t(l)})` : ''}`).join('. ')}
        </desc>
        <defs>
          <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="#ffe45c" />
          </marker>
        </defs>
        {d.edges.map(([a, b, l], i) => {
          const A = byId[a], B = byId[b];
          const [x1, y1] = edgePoint(A.x, A.y, B.x, B.y), [x2, y2] = edgePoint(B.x, B.y, A.x, A.y);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffe45c" strokeWidth="3" strokeDasharray="8 6" markerEnd={`url(#${id}-arrow)`} />
              {l && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} className="dl" textAnchor="middle">{t(l)}</text>}
            </g>
          );
        })}
        {d.nodes.map(n => (
          <g key={n.id} transform={`translate(${n.x - BW / 2} ${n.y - BH / 2})`}>
            <rect x="4" y="4" width={BW} height={BH} rx="6" fill="#000" opacity=".5" />
            <rect width={BW} height={BH} rx="6" fill={FILL[n.kind || 'server']} stroke="#f4f6ff" strokeWidth="3" />
            <text x={BW / 2} y={n.sub ? 30 : 44} className="dn" textAnchor="middle" {...fit(t(n.label), 11)}>{t(n.label)}</text>
            {n.sub && <text x={BW / 2} y={54} className="ds" textAnchor="middle" {...fit(t(n.sub), 7.4)}>{t(n.sub)}</text>}
          </g>
        ))}
      </svg>
      <figcaption>{tr(d.title, lang)}</figcaption>
    </figure>
  );
}
