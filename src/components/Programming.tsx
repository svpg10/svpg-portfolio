import { useEffect, useRef, useState, type FormEvent, type PointerEvent as Press, type ReactNode } from 'react';
import { motion, useDragControls, useReducedMotion } from 'framer-motion';
import { compiling, me, projects, skills } from '../data';
import { movies, sitcoms, songs } from '../funData';
import { go } from '../router';
import './xp.css';

// A Windows XP desktop: ask Word or Paint about me.
// Every answer is built from data.ts and funData.ts, so it cannot say more than the site does.
const list = (area: string) => skills.find(s => s.area === area)!.items.join(', ');
const TOPICS: [string, RegExp, string][] = [
  ['who', /who|about|name|you|pranav|hi|hello/, `I’m ${me.full}. I study electronics at SRM IST, Chennai. I like building in VLSI, machine learning and the web.`],
  ['vlsi', /vlsi|verilog|chip|cmos|memristor|semicon/, `VLSI: ${list('VLSI')}.`],
  ['ml', /\bml\b|machine|learning|neural|\bai\b/, `Machine learning: ${list('Machine learning')}.`],
  ['web', /web|site|front|back|react|code|programming/, `Web. Front end: ${list('Frontend')}. Back end: ${list('Backend')}.`],
  ['projects', /project|built|made|build/, `I have ${projects.length} projects up: ${projects.map(p => p.name).join(', ')}.`],
  ['now', /now|doing|working|paper|current|loading/, compiling.map(c => `${c.what}: ${c.state}.`).join('\n')],
  ['dream', /photo|camera|dream|hobb/, 'I wanted to be a big photographer.'],
  ['movies', /movie|film|cinema|dookudu/, `${movies[0].list[0].title} comes first. Also: ${movies.flatMap(s => s.list).slice(1, 8).map(m => m.title).join(', ')} and more in favorites.`],
  ['sitcoms', /sitcom|show|series|big bang/, sitcoms.flatMap(s => s.list).map(s => s.title).join(', ') + '.'],
  ['music', /music|song|playlist/, `My playlist is Not So Famous, ${songs.length} songs. It starts with ${songs.slice(0, 3).map(s => s.title).join(', ')}.`],
  ['contact', /contact|mail|reach|github|linkedin|hire/, `Mail: ${me.email}\nGitHub: ${me.github}\nLinkedIn: ${me.linkedin}`],
];
const HELP = `Type one of these and press Enter: ${TOPICS.map(t => t[0]).join(', ')}.`;
const answer = (q: string) => {
  const s = q.toLowerCase().trim();
  // the topic's own name wins over a looser word inside a sentence
  return (TOPICS.find(t => t[0] === s) ?? TOPICS.slice(1).find(t => t[1].test(s)) ?? (TOPICS[0][1].test(s) ? TOPICS[0] : null))?.[2] ?? `I don’t have that yet. ${HELP}`;
};

function Ask({ onAsk, label }: { onAsk: (q: string) => void; label: string }) {
  const [q, setQ] = useState('');
  const send = (e: FormEvent) => { e.preventDefault(); if (q.trim()) onAsk(q.trim()); setQ(''); };
  return (
    <form className="ask" onSubmit={send}>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="type here, then press Enter" aria-label={label} autoComplete="off" />
      <button className="xb">Enter</button>
    </form>
  );
}

const menu = (items: string) => <div className="menubar" aria-hidden>{items.split(' ').map(m => <span key={m}><u>{m[0]}</u>{m.slice(1)}</span>)}</div>;

type Line = { q?: string; a: string };

// Word 2003, with its task pane on the right
function Word() {
  const [doc, setDoc] = useState<Line[]>([{ a: `Hello. This document knows about me.\n${HELP}` }]);
  const [n, setN] = useState(0);
  const still = useReducedMotion();
  const page = useRef<HTMLDivElement>(null);
  const last = doc[doc.length - 1].a;

  // the newest answer types itself out
  useEffect(() => {
    if (still) { setN(last.length); return; }
    setN(0);
    const iv = setInterval(() => setN(v => { if (v >= last.length) { clearInterval(iv); return v; } return v + 2; }), 18);
    return () => clearInterval(iv);
  }, [doc]);
  useEffect(() => { page.current!.scrollTop = page.current!.scrollHeight; }, [n]);

  const ask = (q: string) => setDoc(d => [...d, { q, a: answer(q) }]);
  const icons = (s: string) => [...s].map((c, i) => <span key={i} className="tb">{c}</span>);
  return (
    <>
      {menu('File Edit View Insert Format Tools Table Window Help')}
      <div className="toolbar" aria-hidden>{icons('📄📂💾🖨🔍✂📋📌↶↷')}</div>
      <div className="toolbar" aria-hidden><span className="drop wide">Times New Roman</span><span className="drop">12</span><span className="tb"><b>B</b></span><span className="tb"><i>I</i></span><span className="tb"><u>U</u></span>{icons('≡☰🖍')}<span className="tb red">A</span></div>
      <div className="wordbody">
        <div className="docarea">
          <div className="ruler" aria-hidden />
          <div className="paper" ref={page}>
            {doc.map((l, i) => (
              <div key={i}>
                {l.q && <p className="you">&gt; {l.q}</p>}
                <p>{i === doc.length - 1 ? l.a.slice(0, n) : l.a}{i === doc.length - 1 && <span className="caret" />}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="pane">
          <h4>Ask about Pranav</h4>
          {TOPICS.map(t => <button key={t[0]} onClick={() => ask(t[0])}>{t[0]}</button>)}
        </aside>
      </div>
      <p className="sr-only" aria-live="polite">{last}</p>
      <Ask onAsk={ask} label="Ask the document about me" />
      <div className="statusbar"><span>Page 1</span><span>Sec 1</span><span>1/1</span><span>Ln {doc.length}</span><span>English (India)</span></div>
    </>
  );
}

const PALETTE = ['#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#4000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040'];
// Paint's sixteen tools in its own order; the ones without a key are not built
const TOOLS: [string, string, string?][] = [['✩', 'Free-form select'], ['⬚', 'Select'], ['▱', 'Eraser', 'eraser'], ['🪣', 'Fill', 'fill'], ['💉', 'Pick colour', 'pick'], ['🔍', 'Magnifier'], ['✏', 'Pencil', 'pencil'], ['🖌', 'Brush', 'brush'],
  ['💨', 'Airbrush', 'spray'], ['A', 'Text'], ['╲', 'Line', 'line'], ['∿', 'Curve'], ['▭', 'Rectangle', 'rect'], ['⬠', 'Polygon'], ['◯', 'Ellipse', 'ellipse'], ['▢', 'Rounded rectangle', 'round']];
const W = 720, H = 480;

// paint bucket: spread from the clicked dot over every neighbour of the same colour
function flood(c: CanvasRenderingContext2D, x: number, y: number, hex: string) {
  const img = c.getImageData(0, 0, W, H), d = new Uint32Array(img.data.buffer);
  const n = parseInt(hex.slice(1), 16), to = (0xff000000 | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
  const from = d[y * W + x];
  if (from === to) return;
  const todo = [y * W + x];
  while (todo.length) {
    const k = todo.pop()!;
    if (d[k] !== from) continue;
    d[k] = to;
    if (k % W) todo.push(k - 1);
    if (k % W < W - 1) todo.push(k + 1);
    if (k >= W) todo.push(k - W);
    if (k < W * (H - 1)) todo.push(k + W);
  }
  c.putImageData(img, 0, 0);
}

function Paint() {
  const [colour, setColour] = useState('#000080');
  const [tool, setTool] = useState('brush');
  const canvas = useRef<HTMLCanvasElement>(null);
  const start = useRef<{ x: number; y: number; before: ImageData } | null>(null);
  const g = () => canvas.current!.getContext('2d', { willReadFrequently: true })!;

  const write = (text: string) => {
    const c = g();
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.fillStyle = colour === '#ffffff' ? '#000' : colour;
    c.font = '700 32px "Comic Sans MS", cursive'; c.textBaseline = 'top';
    let y = 24;
    for (const para of text.split('\n')) {
      let line = '';
      for (const word of para.split(' ')) {
        if (line && c.measureText(`${line} ${word}`).width > W - 56) { c.fillText(line, 28, y); y += 40; line = word; }
        else line = line ? `${line} ${word}` : word;
      }
      c.fillText(line, 28, y, W - 56); y += 46;
    }
  };
  useEffect(() => { write('Draw here, or type a word below and I will paint the answer.\nTry: who, vlsi, projects, dream.'); }, []);

  const at = (e: Press<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: Math.max(0, Math.min(W - 1, Math.round(((e.clientX - r.left) * W) / r.width))), y: Math.max(0, Math.min(H - 1, Math.round(((e.clientY - r.top) * H) / r.height))) };
  };
  const spray = (x: number, y: number) => { for (let i = 0; i < 30; i++) { const a = Math.random() * 7, r = Math.random() * 18; g().fillRect(x + Math.cos(a) * r, y + Math.sin(a) * r, 1.6, 1.6); } };
  const down = (e: Press<HTMLCanvasElement>) => {
    const c = g(), { x, y } = at(e);
    if (tool === 'fill') { flood(c, x, y, colour); return; }
    if (tool === 'pick') { const p = c.getImageData(x, y, 1, 1).data; setColour('#' + [p[0], p[1], p[2]].map(v => v.toString(16).padStart(2, '0')).join('')); setTool('brush'); return; }
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x, y, before: c.getImageData(0, 0, W, H) };
    c.strokeStyle = c.fillStyle = tool === 'eraser' ? '#ffffff' : colour;
    c.lineWidth = tool === 'eraser' ? 28 : tool === 'brush' ? 9 : tool === 'pencil' ? 2 : 4;
    c.lineCap = c.lineJoin = 'round';
    if (tool === 'spray') spray(x, y); else { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y); c.stroke(); }
  };
  const move = (e: Press<HTMLCanvasElement>) => {
    const s = start.current; if (!s) return;
    const c = g(), { x, y } = at(e);
    if (tool === 'spray') { spray(x, y); return; }
    if (['line', 'rect', 'ellipse', 'round'].includes(tool)) {
      c.putImageData(s.before, 0, 0); c.beginPath();
      if (tool === 'line') { c.moveTo(s.x, s.y); c.lineTo(x, y); }
      else if (tool === 'ellipse') c.ellipse((s.x + x) / 2, (s.y + y) / 2, Math.abs(x - s.x) / 2, Math.abs(y - s.y) / 2, 0, 0, 7);
      else if (tool === 'rect') c.rect(s.x, s.y, x - s.x, y - s.y);
      else c.roundRect(Math.min(s.x, x), Math.min(s.y, y), Math.abs(x - s.x), Math.abs(y - s.y), 18);
      c.stroke();
    } else { c.lineTo(x, y); c.stroke(); }
  };

  return (
    <>
      {menu('File Edit View Image Colors Help')}
      <div className="easel">
        <div className="toolbox" role="group" aria-label="Tools">
          {TOOLS.map(([icon, name, key]) => <button key={name} aria-label={name} title={name} disabled={!key} aria-pressed={key === tool} onClick={() => setTool(key!)}>{icon}</button>)}
        </div>
        <div className="sheetarea">
          <canvas ref={canvas} width={W} height={H} onPointerDown={down} onPointerMove={move} onPointerUp={() => (start.current = null)} aria-label="Drawing canvas" />
        </div>
      </div>
      <div className="palette" role="group" aria-label="Colours">
        <span className="current" style={{ background: colour }} aria-hidden />
        <div>{PALETTE.map(c => <button key={c} style={{ background: c }} aria-label={`Colour ${c}`} aria-pressed={c === colour} onClick={() => setColour(c)} />)}</div>
        <button className="xb" onClick={() => write('')}>Clear</button>
      </div>
      <Ask onAsk={q => write(`> ${q}\n${answer(q)}`)} label="Ask Paint about me" />
      <div className="statusbar"><span>For Help, click Help Topics on the Help Menu.</span><span>{W}x{H}</span></div>
    </>
  );
}

const APPS = {
  word: { name: 'Word', title: 'about_pranav.doc - Microsoft Word', icon: <i className="ic word">W</i>, App: Word },
  paint: { name: 'Paint', title: 'untitled - Paint', icon: <i className="ic paint">🎨</i>, App: Paint },
};
type Id = keyof typeof APPS;

// a window you can drag by its title bar, minimise, maximise and close
function Frame({ title, icon, big, hidden, onMin, onMax, onClose, children }: { title: string; icon: ReactNode; big: boolean; hidden: boolean; onMin: () => void; onMax: () => void; onClose: () => void; children: ReactNode }) {
  const drag = useDragControls();
  return (
    <motion.section className={`xwin ${big ? 'big' : ''}`} hidden={hidden} aria-label={title} drag={!big} dragListener={false} dragControls={drag} dragMomentum={false}
      initial={{ scale: 0.6, opacity: 0 }} animate={big ? { scale: 1, opacity: 1, x: 0, y: 0 } : { scale: 1, opacity: 1 }}>
      <header className="xbar" onPointerDown={e => !big && drag.start(e)} onDoubleClick={onMax}>
        {icon}<span>{title}</span>
        <button className="min" onClick={onMin} aria-label="Minimize">_</button>
        <button className="max" onClick={onMax} aria-label="Maximize">□</button>
        <button className="shut" onClick={onClose} aria-label="Close">×</button>
      </header>
      {children}
    </motion.section>
  );
}

// the green hills and sky, drawn here
const Wallpaper = () => (
  <svg className="wall" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
    <defs>
      <linearGradient id="xsky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#245edb" /><stop offset="1" stopColor="#bfe3ff" /></linearGradient>
      <linearGradient id="xhill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9fd12f" /><stop offset="1" stopColor="#2f6b0f" /></linearGradient>
      <filter id="xblur"><feGaussianBlur stdDeviation="2.2" /></filter>
    </defs>
    <rect width="160" height="100" fill="url(#xsky)" />
    <g fill="#fff" opacity=".8" filter="url(#xblur)"><ellipse cx="36" cy="22" rx="24" ry="6" /><ellipse cx="52" cy="16" rx="14" ry="6" /><ellipse cx="112" cy="30" rx="30" ry="5" /><ellipse cx="130" cy="14" rx="16" ry="4" /></g>
    <path d="M0 66 Q40 46 88 60 T160 54 V100 H0Z" fill="#6fae1f" />
    <path d="M0 80 Q50 54 104 70 T160 76 V100 H0Z" fill="url(#xhill)" />
  </svg>
);

export default function Programming() {
  const [open, setOpen] = useState<Id[]>(['word']);
  const [front, setFront] = useState<Id>('word');
  const [hidden, setHidden] = useState<Id[]>([]);
  const [big, setBig] = useState(() => innerWidth < 900);
  const [menuOpen, setMenu] = useState(false);
  const [time, setTime] = useState(() => new Date());
  useEffect(() => { const iv = setInterval(() => setTime(new Date()), 10_000); return () => clearInterval(iv); }, []);

  const run = (id: Id) => { setOpen(o => (o.includes(id) ? o : [...o, id])); setHidden(h => h.filter(x => x !== id)); setFront(id); setMenu(false); };
  const hide = (id: Id) => setHidden(h => [...h, id]);
  const shut = (id: Id) => setOpen(o => o.filter(x => x !== id));
  const ids = Object.keys(APPS) as Id[];

  return (
    <div className="xp">
      <Wallpaper />
      <nav className="desktop" aria-label="Desktop">
        <span className="shortcut"><i className="ic" aria-hidden>🖥</i>My Computer</span>
        <span className="shortcut"><i className="ic" aria-hidden>📁</i>My Documents</span>
        <span className="shortcut"><i className="ic" aria-hidden>🗑</i>Recycle Bin</span>
        {ids.map(id => <button key={id} className="shortcut" onClick={() => run(id)}>{APPS[id].icon}{APPS[id].name}</button>)}
        <button className="shortcut" onClick={() => go('/fun')}><i className="ic" aria-hidden>⬅️</i>Back to fun side</button>
      </nav>

      {ids.filter(id => open.includes(id)).map(id => {
        const { title, icon, App } = APPS[id];
        return (
          <div key={id} className="layer" style={{ zIndex: front === id ? 3 : 2 }} onPointerDownCapture={() => setFront(id)}>
            <Frame title={title} icon={icon} big={big} hidden={hidden.includes(id)} onMin={() => hide(id)} onMax={() => setBig(b => !b)} onClose={() => shut(id)}><App /></Frame>
          </div>
        );
      })}

      {menuOpen && (
        <div className="startmenu">
          <header><img src="/portrait/rest.webp" alt="" />Pranav</header>
          <div>
            {ids.map(id => <button key={id} onClick={() => run(id)}>{APPS[id].icon}{APPS[id].name}</button>)}
            <a href={`mailto:${me.email}`}><i className="ic" aria-hidden>✉️</i>E-mail</a>
            <a href={me.github} target="_blank" rel="noopener"><i className="ic" aria-hidden>🌐</i>GitHub</a>
          </div>
          <footer><button onClick={() => go('/fun')}><i aria-hidden>⏻</i>Turn Off Computer</button></footer>
        </div>
      )}

      <footer className="xtask">
        <button className="startbtn" aria-expanded={menuOpen} onClick={() => setMenu(m => !m)}>
          <svg viewBox="0 0 20 20" aria-hidden><path d="M1 4q4-3 8 0v6q-4-3-8 0z" fill="#f35325" /><path d="M10 4q4 3 9 0v6q-5 3-9 0z" fill="#81bc06" /><path d="M1 11q4-3 8 0v6q-4-3-8 0z" fill="#05a6f0" /><path d="M10 11q4 3 9 0v6q-5 3-9 0z" fill="#ffba08" /></svg>
          start
        </button>
        {open.map(id => (
          <button key={id} className="taskbtn" aria-pressed={front === id && !hidden.includes(id)} onClick={() => (front === id && !hidden.includes(id) ? hide(id) : run(id))}>{APPS[id].icon}<span>{APPS[id].title}</span></button>
        ))}
        <time>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
      </footer>
    </div>
  );
}
