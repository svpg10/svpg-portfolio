import { useEffect, useRef, useState } from 'react';

// The 20 second "who I am" video, first thing on every visit. Skip is top right (or Escape).
export default function Intro({ onDone }: { onDone: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const v = video.current!;
    // browsers block sound before the first click, so then it plays silently and offers sound
    v.play().catch(e => {
      if (e.name !== 'NotAllowedError') return;
      v.muted = true; setQuiet(true); v.play().catch(() => {});
    });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onDone(); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const sound = () => { const v = video.current!; v.muted = false; v.currentTime = 0; v.play().catch(() => {}); setQuiet(false); };
  const pill = 'absolute rounded-full border-2 border-white bg-black/70 px-5 py-3 text-sm font-medium uppercase tracking-widest text-white backdrop-blur hover:bg-white hover:text-black';

  return (
    <div className="fixed inset-0 z-[200] bg-black">
      <video ref={video} src="/media/intro.mp4" playsInline preload="auto" onEnded={onDone} onError={onDone} className="h-full w-full object-contain" />
      <button onClick={onDone} className={`${pill} right-4 top-4`}>Skip ✕</button>
      {quiet && <button onClick={sound} className={`${pill} bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap`}>🔊 Tap for sound</button>}
    </div>
  );
}
