import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { type Shelf, type Show } from '../funData';
import { Set } from './TvRoom';

const card = (yt: string, size = 'mqdefault') => `https://i.ytimg.com/vi/${yt}/${size}.jpg`;

// the big title card, falling back when an upload has no large picture
function Art({ yt }: { yt: string }) {
  const [src, setSrc] = useState(card(yt, 'maxresdefault'));
  const small = () => setSrc(card(yt, 'hqdefault'));
  return <img src={src} alt="" onError={small} onLoad={e => { if (e.currentTarget.naturalWidth <= 120) small(); }} />;
}

// the trailer on an old BPL set: it switches on like a tube, then plays
function OldScreen({ show, close }: { show: Show; close: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [close]);
  return (
    <motion.div className="theatre" role="dialog" aria-modal="true" aria-label={`${show.title} trailer`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={close}>
      <div className="crt" onClick={e => e.stopPropagation()}>
        <i className="aerial" aria-hidden />
        <i className="doily" aria-hidden />
        <div className="cabinet">
          <motion.div className="tube" initial={{ scaleY: 0.006, scaleX: 0.2 }} animate={{ scaleY: [0.006, 0.006, 1], scaleX: [0.2, 1, 1] }} transition={{ duration: 0.6, times: [0, 0.45, 1], delay: 0.1 }}>
            <iframe src={`https://www.youtube-nocookie.com/embed/${show.yt}?autoplay=1&rel=0`} title={`${show.title} trailer`} allow="autoplay; encrypted-media; fullscreen" referrerPolicy="strict-origin-when-cross-origin" />
          </motion.div>
          <div className="plate"><b>BPL</b><i aria-hidden /><span>{show.title}</span><button onClick={close} autoFocus>switch off</button></div>
        </div>
      </div>
    </motion.div>
  );
}

// a shelf that runs off the edge of the screen, with arrows
function Row({ shelf, play }: { shelf: Shelf; play: (s: Show) => void }) {
  const ul = useRef<HTMLUListElement>(null);
  const slide = (d: number) => ul.current!.scrollBy({ left: d * ul.current!.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section className="row">
      <h3>{shelf.group}<em>✓ in my favourites</em></h3>
      <div className="track">
        <button className="arrow prev" onClick={() => slide(-1)} aria-label={`Scroll ${shelf.group} back`}>‹</button>
        <ul ref={ul}>
          {shelf.list.map(s => (
            <li key={s.yt}>
              <button onClick={() => play(s)} className="poster">
                <img src={card(s.yt)} alt="" loading="lazy" />
                <span className="more"><i aria-hidden>▶</i><i aria-hidden>♥</i><b>{s.title}</b></span>
                <span className="name">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <button className="arrow next" onClick={() => slide(1)} aria-label={`Scroll ${shelf.group} forward`}>›</button>
      </div>
    </section>
  );
}

export default function Screening({ shelves, noun }: { shelves: Shelf[]; noun: string }) {
  const [playing, setPlaying] = useState<Show | null>(null);
  const top = shelves[0].list[0];
  const all = shelves.flatMap(s => s.list);
  return (
    <>
      <section className="billboard">
        <Art yt={top.yt} />
        <div>
          <p className="kicker">{top.tag === 'favourite' ? 'my favourite' : 'first on my list'}</p>
          <h2>{top.title}</h2>
          <span className="btns">
            <button onClick={() => setPlaying(top)}>▶ Play trailer</button>
            <em>♥ {all.length} {noun}</em>
          </span>
        </div>
      </section>
      <div className="shelves">
        {shelves.map(shelf => <Row key={shelf.group} shelf={shelf} play={setPlaying} />)}
        <section className="diary">
          <h3><i /><i /><i />the whole shelf</h3>
          <ul>
            {all.map(s => (
              <li key={s.yt}>
                <button onClick={() => setPlaying(s)} aria-label={`Play ${s.title}`} title={s.title}>
                  <img src={card(s.yt)} alt="" loading="lazy" />
                  <span aria-hidden>♥</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <div className="signoff" aria-hidden><Set channel="bars" doily aerial /><Set channel="static" /><Set channel={top.yt} doily /></div>
      </div>
      {playing && <OldScreen show={playing} close={() => setPlaying(null)} />}
    </>
  );
}
