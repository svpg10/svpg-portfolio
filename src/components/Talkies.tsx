import { type CSSProperties, type PointerEvent } from 'react';
import { projects, type Project } from '../data';

// Projects as hand-painted film hoardings in front of an Indian cinema hall.
const COLOURS = [['#d62828', '#ffc93c'], ['#1d3fa8', '#3fd9c4'], ['#8a1c7c', '#ff8a00'], ['#0f7a4f', '#ffe34d'], ['#e85d04', '#1d3fa8'], ['#c2185b', '#8fd3ff'], ['#4a1f9e', '#ff6ec7'], ['#7a3b16', '#ffc93c'], ['#005f73', '#ff4d6d']];

// the poster leans towards the pointer
const lean = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
  e.currentTarget.style.setProperty('--y', `${-((e.clientY - r.top) / r.height - 0.5) * 16}deg`);
};
const level = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty('--x', '0deg'); e.currentTarget.style.setProperty('--y', '0deg'); };

// painted art for the two without a screenshot: a wafer and a little robot
const ART: Record<string, JSX.Element> = {
  cvd: <><circle cx="80" cy="50" r="38" fill="#cfd8ff" stroke="#111" strokeWidth="2" />{Array.from({ length: 36 }, (_, i) => <rect key={i} x={50 + (i % 6) * 10} y={20 + Math.floor(i / 6) * 10} width="8" height="8" fill={['#ff6ec7', '#3fd9c4', '#ffc93c'][(i * 5) % 3]} />)}</>,
  skillbox: <g stroke="#111" strokeWidth="2.5" fill="#e8ecf5"><path d="M80 14v10" /><circle cx="80" cy="12" r="4" fill="#ff4d4d" /><rect x="52" y="24" width="56" height="40" rx="14" /><circle cx="68" cy="42" r="7" fill="#3fd9c4" /><circle cx="92" cy="42" r="7" fill="#3fd9c4" /><path d="M68 55q12 7 24 0" fill="none" /><rect x="60" y="68" width="40" height="24" rx="8" /></g>,
};

function Hoarding({ p, i }: { p: Project; i: number }) {
  const [a, b] = COLOURS[i % COLOURS.length];
  return (
    <li className={`hoarding ${i < 3 ? 'lead-film' : ''}`} style={{ '--a': a, '--b': b, '--i': i } as CSSProperties}>
      <a href={p.live ?? p.code} target="_blank" rel="noopener" onPointerMove={lean} onPointerLeave={level}>
        <span className="art">
          {ART[p.id] ? <svg viewBox="0 0 160 100" aria-hidden>{ART[p.id]}</svg> : <img src={`/shots/${p.shot ?? { claim: 'claimnirnay', silicon: 'siliconsetu' }[p.id] ?? p.id}.webp`} alt="" loading="lazy" />}
          <em>{p.kind}</em>
        </span>
        <strong>{p.name}</strong>
        <span className="story">{p.blurb}</span>
        <span className="cast">{p.stack.map(s => <i key={s}>{s}</i>)}</span>
        <span className="ticket">{p.live ? 'Watch it live' : 'See the code'}</span>
      </a>
    </li>
  );
}

export default function Talkies() {
  return (
    <>
      <p className="nowshowing"><span>Now showing: {projects.length} projects</span></p>
      <ul className="hoardings">{projects.map((p, i) => <Hoarding key={p.id} p={p} i={i} />)}</ul>
    </>
  );
}
