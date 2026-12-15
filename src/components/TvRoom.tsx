import { useEffect, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import { movies } from '../funData';

// A hazy 1990s Indian front room: distemper wall, red-oxide floor, a marigold toran and
// chunky tube televisions with doilies on top, playing the title cards from the Telugu shelf.

// one noise picture, made once and shared by every screen
let noise = '';
const grain = () => {
  if (noise) return noise;
  const c = document.createElement('canvas'), g = c.getContext('2d')!;
  c.width = c.height = 96;
  const d = g.createImageData(96, 96);
  for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0);
  return (noise = `url(${c.toDataURL()})`);
};

const CHANNELS = ['bars', ...movies[0].list.map(m => m.yt), 'static', ...movies[1].list.slice(0, 3).map(m => m.yt)];

export function Set({ channel, className = '', doily, aerial }: { channel: string; className?: string; doily?: boolean; aerial?: boolean }) {
  return (
    <div className={`set ${className}`}>
      {aerial && <i className="aerial" />}
      {doily && <i className="doily" />}
      <div className="cabinet">
        <div className="glass">
          {channel === 'bars' ? <span className="bars" /> : channel !== 'static' && <img key={channel} src={`https://i.ytimg.com/vi/${channel}/mqdefault.jpg`} alt="" />}
          <span className={`snow ${channel === 'static' ? 'full' : ''}`} />
        </div>
        <div className="side"><i /><i /><b /></div>
        <span className="brand">BPL</span>
      </div>
    </div>
  );
}

export default function TvRoom({ className = '' }: { className?: string }) {
  const still = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (still) return;
    const iv = setInterval(() => { if (!document.hidden) setTick(t => t + 1); }, 900);
    return () => clearInterval(iv);
  }, [still]);
  // each set changes channel in its own turn, not all at once
  const on = (n: number) => CHANNELS[(n * 3 + Math.floor((tick + n * 2) / 4)) % CHANNELS.length];

  return (
    <div className={`tvroom ${className}`} style={{ '--grain': grain() } as CSSProperties} aria-hidden>
      <div className="toran">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</div>
      <div className="tubelight" />
      <div className="clockface"><i /><b /></div>
      <div className="calendar"><b>DEC</b><span>2004</span></div>
      <div className="floor" />
      <div className="stack left">
        <Set channel={on(0)} className="small" aerial />
        <Set channel={on(1)} className="mid" doily />
        <Set channel={on(2)} />
      </div>
      <div className="stack right">
        <Set channel={on(3)} className="mid" aerial />
        <Set channel={on(4)} className="small" doily />
        <Set channel={on(5)} />
      </div>
    </div>
  );
}
