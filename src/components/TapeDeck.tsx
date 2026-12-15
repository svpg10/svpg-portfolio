import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { songs } from '../funData';
import { tiger } from '../tiger';
import TvRoom from './TvRoom';

const art = (yt: string) => `https://i.ytimg.com/vi/${yt}/mqdefault.jpg`;
const secs = (len: string) => len.split(':').reduce((t, n) => t * 60 + +n, 0);
const total = Math.round(songs.reduce((t, s) => t + secs(s.len), 0) / 60);
const eq = <span className="eq" aria-hidden><i /><i /><i /><i /></span>;

const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// The old tape recorder: the cassette drops in and you only hear it. YouTube's player does the playing,
// out of sight, and is told by message to play, pause and wind.
// shortcut: hiding the player is against YouTube's embed terms; use own audio files or show it before going public if that matters.
function Recorder({ i, setI, close }: { i: number; setI: (n: number) => void; close: () => void }) {
  const [seated, setSeated] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const still = useReducedMotion();
  const say = (msg: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(msg), '*');
  const command = (func: string, ...args: unknown[]) => say({ event: 'command', func, args });
  const song = songs[i], length = secs(song.len);
  const step = (d: number) => { setPlaying(false); setTime(0); setI((i + d + songs.length) % songs.length); };
  const wind = (t: number) => { const to = Math.min(Math.max(t, 0), length - 1); setTime(to); command('seekTo', to, true); };

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      const d = JSON.parse(e.data);
      if (typeof d.info?.currentTime === 'number') setTime(d.info.currentTime);
      const state = d.event === 'onStateChange' ? d.info : d.info?.playerState;
      if (state === undefined) return;
      setPlaying(state === 1);
      if (state === 0) step(1); // ended: next tape (a repeat of the message sets the same song again)
    };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('message', on); addEventListener('keydown', key);
    return () => { removeEventListener('message', on); removeEventListener('keydown', key); };
  });

  return (
    <motion.div className={`room ${playing ? 'spin' : ''}`} role="dialog" aria-modal="true" aria-label="Tape recorder" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <TvRoom className="behind" />
      <button onClick={close} className="eject" autoFocus>⏏ back to the list</button>
      {playing && <div className="notes" aria-hidden>{Array.from({ length: 10 }, (_, n) => <i key={n} style={{ '--n': n } as CSSProperties}>{n % 2 ? '♪' : '♫'}</i>)}</div>}
      <div className="radio" style={{ '--p': Math.min(time / length, 1) } as CSSProperties}>
        <i className="handle" aria-hidden />
        <div className="dial" aria-hidden><i style={{ left: `${4 + (i / songs.length) * 90}%` }} /><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div>
        <div className="speaker" aria-hidden><i /></div>
        <div className="middle">
          <div className="vu" aria-hidden>{Array.from({ length: 18 }, (_, n) => <i key={n} style={{ '--n': n } as CSSProperties} />)}</div>
          <div className="slot">
            <motion.div key={song.yt} className="cassette" initial={{ y: still ? 0 : '-130%', rotate: still ? 0 : -7 }} animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.3, 1.2, 0.5, 1] }} onAnimationComplete={() => setSeated(i)}>
              <img src={art(song.yt)} alt="" />
              <p>{song.title}<small>{song.by}</small></p>
              <div aria-hidden><i className="from" /><i className="to" /></div>
            </motion.div>
          </div>
          <div className="counter"><b>{clock(time)}</b>
            <input type="range" min={0} max={length} step={1} value={Math.min(Math.floor(time), length)} onChange={e => wind(+e.target.value)} aria-label="Point in the song" aria-valuetext={clock(time)} />
            <b>{song.len}</b></div>
          <div className="keys">
            <button onClick={() => step(-1)} aria-label="Previous song">{'⏮\uFE0E'}<small>prev</small></button>
            <button onClick={() => wind(time - 10)} aria-label="Rewind 10 seconds">{'⏪\uFE0E'}<small>rew</small></button>
            <button onClick={() => command(playing ? 'pauseVideo' : 'playVideo')} aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing}>{playing ? '⏸\uFE0E' : '▶\uFE0E'}<small>{playing ? 'pause' : 'play'}</small></button>
            <button onClick={() => wind(time + 10)} aria-label="Forward 10 seconds">{'⏩\uFE0E'}<small>f.fwd</small></button>
            <button onClick={() => step(1)} aria-label="Next song">{'⏭\uFE0E'}<small>next</small></button>
          </div>
        </div>
        <div className="speaker" aria-hidden><i /></div>
      </div>
      <div className="unseen" aria-hidden>
        {seated === i && <iframe key={song.yt} ref={frame} title={song.title} tabIndex={-1} allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${song.yt}?autoplay=1&enablejsapi=1&rel=0&origin=${location.origin}`}
          onLoad={() => { say({ event: 'listening', id: 1 }); command('addEventListener', 'onStateChange'); }} />}
      </div>
    </motion.div>
  );
}

// a music app: library on the left, the playlist in the middle, what is loaded along the bottom
export default function TapeDeck() {
  const [i, setI] = useState(0);
  const [room, setRoom] = useState(false);
  const [find, setFind] = useState('');
  const open = (n: number) => { tiger.pause(); setI(n); setRoom(true); };
  const now = songs[i];
  const rows = songs.map((s, n) => [s, n] as const).filter(([s]) => `${s.title} ${s.by}`.toLowerCase().includes(find.trim().toLowerCase()));
  const mosaic = <span className="mosaic" aria-hidden>{[0, 4, 14, 53].map(n => <img key={n} src={art(songs[n].yt)} alt="" />)}</span>;

  return (
    <div className="music" style={{ '--art': `url(${art(now.yt)})` } as CSSProperties}>
      <aside>
        <label>⌕<input value={find} onChange={e => setFind(e.target.value)} placeholder="What do you want to play?" aria-label="Search my songs" /></label>
        <h4>Your Library</h4>
        <div className="lib">{mosaic}<p><b>Not So Famous</b><span>Playlist · {songs.length} songs</span></p></div>
      </aside>
      <div className="list">
        <header className="album">
          {mosaic}
          <div>
            <p>Playlist</p>
            <h2>Not So Famous</h2>
            <p>pranav · {songs.length} songs, about {Math.floor(total / 60)} hr {total % 60} min</p>
          </div>
        </header>
        <div className="controls">
          <button className="go" onClick={() => open(i)} aria-label="Play">▶</button>
          <button className="mix" onClick={() => open(Math.floor(Math.random() * songs.length))} aria-label="Shuffle">⇄</button>
        </div>
        <ul className="covers">
          {[4, 5, 11, 53, 58, 60].map(n => (
            <li key={n}><button onClick={() => open(n)} aria-label={`Play ${songs[n].title}`}><img src={art(songs[n].yt)} alt="" loading="lazy" /><i aria-hidden>▶</i><span>{songs[n].title}</span></button></li>
          ))}
        </ul>
        <div className="cols" aria-hidden><span>#</span><span>Title</span><span>⏱</span></div>
        <ol className="tracks">
          {rows.map(([s, n]) => (
            <li key={s.yt}>
              <button onClick={() => open(n)} aria-current={n === i}>
                <span className="no">{n === i ? eq : <><b>{n + 1}</b><b className="p">▶</b></>}</span>
                <img src={art(s.yt)} alt="" loading="lazy" />
                <span className="what">{s.title}<small>{s.by}</small></span>
                <span className="len">{s.len}</span>
              </button>
            </li>
          ))}
        </ol>
        {!rows.length && <p className="none">No song of mine matches “{find}”.</p>}
      </div>
      <div className="nowbar">
        <img src={art(now.yt)} alt="" />
        <p><b>{now.title}</b><span>{now.by}</span></p>
        <button onClick={() => setI((i + songs.length - 1) % songs.length)} aria-label="Load the previous song">⏮</button>
        <button className="go" onClick={() => open(i)} aria-label="Open the tape recorder">▶</button>
        <button onClick={() => setI((i + 1) % songs.length)} aria-label="Load the next song">⏭</button>
      </div>
      {room && <Recorder i={i} setI={setI} close={() => setRoom(false)} />}
    </div>
  );
}
