import { useEffect, useRef } from 'react';

// Page change: a wave of dots grows out from where you clicked until it covers the screen,
// the page swaps underneath, and the dots shrink away along the same wave.
export default function Wipe({ from, onCovered, onDone }: { from: { x: number; y: number }; onCovered: () => void; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!;
    const w = (c.width = innerWidth), h = (c.height = innerHeight);
    const gap = 46, full = gap * 0.76, far = Math.hypot(Math.max(from.x, w - from.x), Math.max(from.y, h - from.y));
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const draw = (colour: string, t: number, leaving: boolean) => {
      g.fillStyle = colour; g.beginPath();
      for (let y = 0; y <= h + gap; y += gap) for (let x = 0; x <= w + gap; x += gap) {
        const local = clamp((t * 1.6 - Math.hypot(x - from.x, y - from.y) / far * 0.6));
        const r = full * (leaving ? 1 - local : local);
        if (r > 0.5) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
      }
      g.fill();
    };
    let raf = 0, start = 0, leaving = false;
    const frame = (now: number) => {
      start ||= now;
      const t = (now - start) / 560;
      g.clearRect(0, 0, w, h);
      if (!leaving) { draw('#ff4433', t * 1.25, false); draw('#161618', t * 1.25 - 0.25, false); }
      else { draw('#ff4433', t * 1.25 - 0.25, true); draw('#161618', t * 1.25, true); }
      if (t < 1) raf = requestAnimationFrame(frame);
      else if (!leaving) { leaving = true; start = 0; onCovered(); raf = requestAnimationFrame(() => (raf = requestAnimationFrame(frame))); }
      else onDone();
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} className="fixed inset-0 z-[100] h-full w-full" aria-hidden />;
}
