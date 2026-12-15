import { useRef, useState, type PointerEvent } from 'react';

// stickers sit in a tray under the face: drag them onto it, double-click to put one back
const ink = { stroke: '#1b0f3b', strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const PROPS = [
  { id: 'shades', w: 30, vb: '0 0 100 50', art: <g {...ink}><rect x="4" y="8" width="40" height="28" rx="10" fill="#111" /><rect x="56" y="8" width="40" height="28" rx="10" fill="#111" /><path d="M44 18h12M4 14L0 8M96 14l4-6" fill="none" /><path d="M12 15h12" stroke="#fff" strokeWidth="3" /><path d="M64 15h12" stroke="#fff" strokeWidth="3" /></g> },
  { id: 'tache', w: 26, vb: '0 0 100 50', art: <g {...ink} fill="#3a2214"><path d="M50 14C40 4 14 2 4 18c10 0 18 6 26 14 8 6 16-2 20-10 4 8 12 16 20 10 8-8 16-14 26-14C86 2 60 4 50 14Z" /></g> },
  { id: 'hat', w: 24, vb: '0 0 100 100', art: <g {...ink}><path d="M50 8L86 92H14Z" fill="#ff4d8d" /><path d="M30 56l40 0M22 76l56 0" stroke="#ffe34d" strokeWidth="6" fill="none" /><circle cx="50" cy="8" r="8" fill="#ffe34d" /></g> },
  { id: 'crown', w: 26, vb: '0 0 100 80', art: <g {...ink}><path d="M8 70L2 16l28 22L50 6l20 32 28-22-6 54Z" fill="#ffc93c" /><circle cx="50" cy="52" r="6" fill="#ff3b30" /><circle cx="26" cy="54" r="4" fill="#3fd9c4" /><circle cx="74" cy="54" r="4" fill="#3fd9c4" /></g> },
  { id: 'nose', w: 11, vb: '0 0 100 100', art: <g {...ink}><circle cx="50" cy="50" r="42" fill="#ff3b30" /><circle cx="36" cy="36" r="10" fill="#fff" stroke="none" opacity=".8" /></g> },
] as const;
const HOME = PROPS.map((_, i) => ({ x: 22 + i * 14, y: 72 }));

export default function Dressup() {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(HOME);
  const [z, setZ] = useState(PROPS.map((_, i) => i));
  const drag = useRef(-1);

  const move = (i: number, e: PointerEvent) => {
    if (drag.current !== i) return;
    const b = box.current!.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, (e.clientX - b.left) / b.width * 100)), y = Math.min(100, Math.max(0, (e.clientY - b.top) / b.height * 100));
    setPos(p => p.map((q, j) => (j === i ? { x, y } : q)));
  };
  const down = (i: number, e: PointerEvent) => {
    drag.current = i; e.currentTarget.setPointerCapture(e.pointerId);
    setZ(s => s.map((v, j) => (j === i ? s.length + 1 : v)));
  };
  return (
    <div ref={box} className="dressup">
      {PROPS.map((p, i) => (
        <svg key={p.id} viewBox={p.vb} role="img" aria-label={`${p.id} sticker: drag it onto the face, double-click to put it back`}
          className="prop" style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, width: `${p.w}%`, zIndex: z[i] }}
          onPointerDown={e => down(i, e)} onPointerMove={e => move(i, e)} onPointerUp={() => { drag.current = -1; }}
          onDoubleClick={() => setPos(s => s.map((q, j) => (j === i ? HOME[i] : q)))}>
          {p.art}
        </svg>
      ))}
    </div>
  );
}
