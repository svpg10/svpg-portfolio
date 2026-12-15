import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { compiling, me } from '../data';
import { movies, photos, sitcoms } from '../funData';
import { go, useRoute } from '../router';
import { CUE, PEAK, roar, tiger, WORDS } from '../tiger';
import Jaws from '../components/Jaws';
import TapeDeck from '../components/TapeDeck';
import Screening from '../components/Screening';
import TvRoom from '../components/TvRoom';
import Programming from '../components/Programming';
import Talkies from '../components/Talkies';
import Dressup from '../components/Dressup';import './fun.css';

// the line, one word at a time: each slams in huge while the sentence builds underneath, and the tiger wakes
function Roar({ said }: { said: number }) {
  const word = said ? WORDS[said - 1][1] : '';
  const loud = word === 'tiger' || word === 'mouth!';
  return (
    <div className={`roar ${said >= 6 ? 'awake' : ''}`} style={{ '--heat': said / WORDS.length } as CSSProperties}>
      <i className="stripes" aria-hidden />
      <svg className="eyes" viewBox="0 0 200 50" aria-hidden>
        {[45, 155].map(x => <g key={x}><path d={`M${x - 36} 30 Q${x} -4 ${x + 36} 22 Q${x} 52 ${x - 36} 30Z`} fill="#ffd21f" stroke="#ff5a00" strokeWidth="2" /><ellipse cx={x} cy="25" rx="4.5" ry="17" fill="#000" /></g>)}
      </svg>
      {said > 0 && (
        <div key={said} className={`hit ${loud ? 'loud' : ''}`} aria-hidden>
          <i className="bang" />
          <strong style={{ fontSize: `min(${(130 / Math.max(word.length, 3)).toFixed(1)}vw, 42vh)` }}>{word}</strong>
        </div>
      )}
      <p>{WORDS.slice(0, said).map(([, w], i) => <span key={i}>{w}</span>)}</p>
    </div>
  );
}

// black screen and the tiger clip; on "mouth!" the jaws shut, and they open onto the page
function Opening({ onReveal }: { onReveal: (withSong: boolean) => void }) {
  const [step, setStep] = useState<'gate' | 'clip' | 'bite' | 'open' | 'done'>(() => (tiger.paused ? 'gate' : 'clip'));
  const [said, setSaid] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (step !== 'clip') return;
    const iv = setInterval(() => {
      setSaid(WORDS.filter(([t]) => t <= tiger.currentTime + 0.02).length);
      if (tiger.currentTime >= CUE || tiger.ended) { if (still) { setStep('done'); onReveal(true); } else setStep('bite'); }
      else if (tiger.paused) setStep('gate');
    }, 30);
    return () => clearInterval(iv);
  }, [step]);

  const skip = () => { tiger.pause(); setStep('done'); onReveal(false); };
  if (step === 'done') return null;
  return (
    <>
      {step !== 'open' && (
        <div className="opening">
          {step === 'gate'
            ? <button onClick={() => { roar(); setStep('clip'); }} className="btn95">▶ play with sound</button>
            : <Roar said={said} />}
          <button onClick={skip} className="skip">skip</button>
        </div>
      )}
      {(step === 'bite' || step === 'open') && <Jaws onShut={() => { setStep('open'); onReveal(true); }} onDone={() => setStep('done')} />}
    </>
  );
}

function Camera() {
  const [i, setI] = useState(0);
  const [flash, setFlash] = useState(0);
  const step = (d: number) => setI(n => (n + d + photos.length) % photos.length);
  return (
    <div className="cam">
      <div className="lcd">
        {photos.length ? <><img src={photos[i]} alt={`Photo ${i + 1} I took`} /><img src={photos[i]} alt="" aria-hidden className="bloom" /></>
          : <p>no photos yet<br />mine are on the way</p>}
        <span className="rec">● {photos.length ? `${i + 1}/${photos.length}` : '0/0'}</span>
        <span className="stamp">'04 12 25</span>
      </div>
      <div className="pad">
        <button className="shutter" onClick={() => setFlash(f => f + 1)} aria-label="Press the shutter" />
        <button onClick={() => step(-1)} disabled={!photos.length} aria-label="Previous photo">◀</button>
        <button onClick={() => step(1)} disabled={!photos.length} aria-label="Next photo">▶</button>
      </div>
      {flash > 0 && <motion.div key={flash} className="flash" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.6 }} />}
    </div>
  );
}

const TABS = ['movies', 'sitcoms', 'music'] as const;

// its own little streaming app
function Favorites() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('movies');
  return (
    <div className={`app app-${tab}`}>
      <nav className="appbar">
        <button onClick={() => go('/fun')} aria-label="◀ back" className="backbtn">‹</button>
        <h1>{me.tag}<i>+</i></h1>
        <div className="tabs">
          {TABS.map(t => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}
        </div>
      </nav>
      {tab === 'movies' && <Screening key="m" shelves={movies} noun="films" />}
      {tab === 'sitcoms' && <Screening key="s" shelves={sitcoms} noun="sitcoms" />}
      {tab === 'music' && <TapeDeck />}
    </div>
  );
}

// hand-drawn stickers
const ink = { stroke: '#2a1263', strokeWidth: 4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const STICKERS = [
  <><path d="M18 40c-10 10-6 44 14 46s56 6 62-18-6-40-34-40-30 0-42 12Z" fill="url(#g1)" /><g {...ink} fill="#fff6e3"><rect x="22" y="36" width="62" height="42" rx="8" /><path d="M38 36l6-10h18l6 10" /><circle cx="53" cy="57" r="13" fill="#8fd3ff" /><path d="M12 20l8 8M30 12l2 10" fill="none" /></g></>,
  <><path d="M16 56c0-30 30-40 52-30s30 40 6 52-58 6-58-22Z" fill="url(#g2)" /><g {...ink} fill="#fff6e3"><rect x="18" y="32" width="66" height="44" rx="5" /><circle cx="37" cy="52" r="8" /><circle cx="65" cy="52" r="8" /><path d="M33 76l5-10h26l5 10" /><path d="M29 40h44" fill="none" /></g></>,
  <><path d="M24 20c24-14 66 4 66 36s-30 40-54 30S0 34 24 20Z" fill="url(#g1)" /><g {...ink} fill="#ffc93c"><path d="M26 46h52v32H26z" /><path d="M24 34l52-10 3 12-52 10Z" fill="#fff6e3" /><path d="M36 32l8 10M52 29l8 10" fill="none" /><path d="M46 54v16l14-8Z" fill="#2a1263" /></g></>,
  <><path d="M20 30c18-24 64-16 70 18s-24 46-50 40S4 54 20 30Z" fill="url(#g2)" /><g {...ink} fill="#ffc93c"><rect x="20" y="34" width="62" height="46" rx="9" /><rect x="28" y="42" width="36" height="30" rx="6" fill="#fff6e3" /><path d="M38 18l13 16 15-18" fill="none" /><circle cx="73" cy="48" r="3" fill="#2a1263" /><circle cx="73" cy="61" r="3" fill="#2a1263" /></g></>,
];

// one painted logo per folder
const O = { stroke: '#1b0f3b', strokeWidth: 2.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const FOLDERS = [
  { id: 'hobbies', bg: '#ff5a1f', art: <g {...O}>
    <path d="M6 74 Q30 92 56 80 T96 78 L94 92 Q70 98 52 92 T8 90Z" fill="#1b0f3b" />{[14, 28, 42, 56, 70, 82].map(x => <rect key={x} x={x} y="82" width="7" height="6" fill="#ffe9b0" stroke="none" />)}
    <path d="M28 30l7-11h22l7 11" fill="#d9dde8" /><rect x="12" y="30" width="72" height="46" rx="9" fill="#2b2f3d" /><rect x="12" y="38" width="72" height="13" fill="#d9dde8" />
    <circle cx="48" cy="55" r="20" fill="#d9dde8" /><circle cx="48" cy="55" r="14" fill="#1b2a6b" /><circle cx="48" cy="55" r="7" fill="#3fd9c4" /><circle cx="43" cy="50" r="3.5" fill="#fff" stroke="none" />
    <rect x="68" y="41" width="11" height="7" rx="2" fill="#ff4d4d" /><path d="M80 6l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#ffe34d" /></g> },
  { id: 'projects', bg: '#2347d9', art: <g {...O}>
    {[30, 42, 54, 66].map(v => <g key={v} stroke="#ffd23f" strokeWidth="4.5"><path d={`M${v} 12v14M${v} 74v14M12 ${v}h14M74 ${v}h14`} fill="none" /></g>)}
    <rect x="23" y="23" width="54" height="54" rx="8" fill="#1b0f3b" /><rect x="31" y="31" width="38" height="38" rx="4" fill="#3fd9c4" />
    <path d="M55 34L40 54h9l-4 14 17-22h-10z" fill="#ffe34d" /><path d="M84 6l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5Z" fill="#fff" /></g> },
  { id: 'favorites', bg: '#e0218a', art: <g {...O}>
    <path d="M50 88C10 62 6 40 16 27c10-12 27-9 34 5 7-14 24-17 34-5 10 13 6 35-34 61Z" fill="#ff3b30" /><path d="M20 34q4-9 14-8" fill="none" stroke="#fff" />
    <g transform="rotate(-8 50 56)"><rect x="28" y="50" width="46" height="27" rx="3" fill="#fff6e3" /><path d="M27 40l47-8 2 9-47 8Z" fill="#1b0f3b" /><path d="M36 39l6 8M50 36l6 8M64 34l6 8" stroke="#fff" /><path d="M46 56v15l13-7.5Z" fill="#ffc93c" /></g>
    <path d="M84 62v-16l12-3v15" fill="none" stroke="#ffe34d" strokeWidth="3.5" /><circle cx="80" cy="63" r="4.5" fill="#ffe34d" /><circle cx="92" cy="59" r="4.5" fill="#ffe34d" /></g> },
  { id: 'programming', bg: '#2a8fe8', art: <g {...O}>
    <path d="M0 72Q28 54 58 68T100 62V100H0Z" fill="#6fbf1f" /><rect x="14" y="14" width="72" height="54" rx="7" fill="#e9e6d8" /><rect x="20" y="20" width="60" height="42" fill="#fff" />
    <rect x="20" y="20" width="60" height="11" fill="#0a5be6" stroke="none" /><rect x="69" y="22" width="8" height="7" rx="1.5" fill="#e0492c" stroke="none" />
    <path d="M27 40l9 6-9 6M42 53h15" fill="none" strokeWidth="4" /><path d="M42 68h16l4 12H38Z" fill="#cfccbd" /><rect x="28" y="80" width="44" height="8" rx="3" fill="#e9e6d8" />
    <path d="M66 46l24 22-11 1 6 12-8 4-6-13-7 8z" fill="#ffd23f" /></g> },
] as const;
type Folder = (typeof FOLDERS)[number]['id'];

const burst = (n: number, r1: number, r2: number) => Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n, r = i % 2 ? r2 : r1; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`; }).join(' ');

// a moving strip of film made of the title cards
function Film() {
  const cards = movies.flatMap(s => s.list).slice(0, 12);
  return (
    <div className="film" aria-hidden>
      <div>{[...cards, ...cards].map((c, i) => <img key={i} src={`https://i.ytimg.com/vi/${c.yt}/mqdefault.jpg`} alt="" />)}</div>
    </div>
  );
}

// little stars that fall off the pointer
function Sparkles() {
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    let last = 0;
    const add = (e: PointerEvent) => {
      if (e.timeStamp - last < 45) return;
      last = e.timeStamp;
      const s = document.createElement('i');
      s.textContent = '✦★✶♪'[Math.floor(Math.random() * 4)];
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:hsl(${Math.random() * 360} 100% 65%);--dx:${Math.random() * 60 - 30}px`;
      s.onanimationend = () => s.remove();
      box.current?.append(s);
    };
    addEventListener('pointermove', add);
    return () => removeEventListener('pointermove', add);
  }, [still]);
  return <div className="sparkles" ref={box} aria-hidden />;
}

export default function Fun() {
  const route = useRoute();
  const page = route.slice('/fun/'.length) as Folder | '';
  const [live, setLive] = useState<false | 'song' | 'quiet'>(false);
  // the black screen only plays on the way in from outside, not when one of the pages is opened directly
  const [intro] = useState(() => page === '');
  const [flip, setFlip] = useState<Folder | null>(null);
  const still = useReducedMotion();
  const [time, setTime] = useState(() => new Date());
  useEffect(() => { const iv = setInterval(() => setTime(new Date()), 10_000); return () => clearInterval(iv); }, []);
  useEffect(() => { scrollTo(0, 0); }, [page]);

  // changing page is changing channel: a burst of static, then the new picture rolls in
  useEffect(() => {
    if (!flip) return;
    const a = setTimeout(() => go(`/fun/${flip}`), 260), b = setTimeout(() => setFlip(null), 620);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [flip]);
  const open = (id: Folder) => (still ? go(`/fun/${id}`) : setFlip(id));

  return (
    // with the song, the stickers wait for its loudest point
    <div className={`fun ${live || !intro ? 'live' : ''} page-${page || 'desk'}`} style={{ '--peak': live === 'song' ? `${Math.max(0, PEAK - tiger.currentTime).toFixed(2)}s` : '0s' } as CSSProperties}>
      {intro && <Opening onReveal={song => setLive(song ? 'song' : 'quiet')} />}
      {page !== 'favorites' && page !== 'programming' && <TvRoom />}
      {page !== 'programming' && <Sparkles />}

      {page === '' && (
        <>
          <header className="hero">
            <i className="rays" aria-hidden />
            <h1><span>the fun side of</span> pranav</h1>
            <div className="me">
              <svg className="halo" viewBox="0 0 100 100" aria-hidden><polygon points={burst(18, 50, 37)} /></svg>
              <svg className="halo two" viewBox="0 0 100 100" aria-hidden><polygon points={burst(14, 41, 31)} /></svg>
              <img src="/portrait/rest.webp" alt="Pranav" draggable={false} />
              <span className="date" aria-hidden>'04 12 25</span>
              <Dressup />
            </div>
            {STICKERS.map((s, i) => (
              <svg key={i} viewBox="0 0 100 100" className={`sticker s${i}`} style={{ '--i': i } as CSSProperties} aria-hidden>
                <defs><linearGradient id="g1" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#ff8ccf" /><stop offset="1" stopColor="#ffc93c" /></linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8fd3ff" /><stop offset="1" stopColor="#3fd9c4" /></linearGradient></defs>
                {s}
              </svg>
            ))}
            <section className="win note" aria-label="about_me.txt">
              <header className="bar"><span>about_me.txt</span><span aria-hidden className="x">×</span></header>
              <div className="body">
                <p>Hey, I’m an electronics student at SRM IST, Chennai. I like building in VLSI, machine learning and the web.</p>
                <p>I wanted to be a big photographer.</p>
              </div>
            </section>
          </header>
          <Film />
          <nav className="folders" aria-label="Pages">
            {FOLDERS.map(f => (
              <button key={f.id} onClick={() => open(f.id)} style={{ background: f.bg }}>
                <svg viewBox="0 0 100 100" aria-hidden>{f.art}</svg>
                <span>{f.id}</span>
              </button>
            ))}
          </nav>
        </>
      )}

      {(page === 'hobbies' || page === 'projects') && (
        <motion.div key={page} className="sheet" initial={{ opacity: 0, scaleY: 0.02 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: 0.3 }}>
          <header className="sheet-head">
            <button onClick={() => go('/fun')} className="btn95">◀ back</button>
            <h2>{page}</h2>
          </header>
          {page === 'hobbies' && (
            <>
              <p className="lead">Photos, movies, sitcoms and music.</p>
              <Camera />
              <Film />
            </>
          )}
          {page === 'projects' && (
            <>
              <Talkies />
              <div className="loading95">
                <h3>still loading</h3>
                {compiling.map(c => <p key={c.what}>{c.what}<em>{c.state}</em><i aria-hidden /></p>)}
              </div>
              <button onClick={() => go('/pro')} className="btn95 mt-6">open the professional side</button>
            </>
          )}
        </motion.div>
      )}

      {page === 'favorites' && <Favorites />}

      {page === 'programming' && <Programming />}

      {flip && <div className="flip" aria-hidden />}

      {page !== 'programming' && <footer className="taskbar">
        <button onClick={() => go('/')} className="btn95 start">home</button>
        {page !== '' && <span className="task">{page}</span>}
        <a className="task ml-auto" href={`mailto:${me.email}`}>mail me</a>
        <time className="clock">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
      </footer>}
      {page !== 'programming' && <div className="bulbs" aria-hidden />}
    </div>
  );
}
