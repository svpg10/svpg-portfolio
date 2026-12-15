import { useEffect, useRef } from 'react';

// 9x9 pixel icons, drawn here
const ICONS: Record<string, string> = {
  taxsense: '#########|.........|#########|...#...#.|.###..##.|#....##..|##..##...|..###....|....##...',
  zenith:   '...###...|..#####..|.#######.|########.|###.#.###|.########|.#######.|..#####..|...###...',
  explain:  '##.......|##.......|.#.......|.######..|.#....#..|.#....##.|##.....##|##.....##|.........',
  cvd:      '...###...|.##...##.|.#.###.#.|#.#####.#|#.#####.#|#.#####.#|.#.###.#.|.##...##.|...###...',
  silicon:  '..#.#.#..|.#######.|##.....##|.#.###.#.|##.###.##|.#.###.#.|##.....##|.#######.|..#.#.#..',
  claim:    '#########|#.......#|#.....#.#|#....##.#|#.#.##..#|#.###...#|.#.#...#.|..#...#..|...###...',
  skillbox: '....#....|....#....|.#######.|#.......#|#.##.##.#|#.##.##.#|#.......#|#..###..#|.#######.',
  whatif:   '..#####..|.##...##.|......##.|.....##..|....##...|...##....|...##....|.........|...##....',
  slides:   '#########|#.......#|#.##....#|#.......#|#.#####.#|#.......#|#########|....#....|..#####..',
  resume:   '######...|#....##..|#....#.#.|#.##.###.|#.......#|#.#####.#|#.......#|#.#####.#|#########',
};
export function Pix({ id, size = 36, className }: { id: string; size?: number; className?: string }) {
  const rows = (ICONS[id] ?? ICONS.silicon).split('|');
  return (
    <svg viewBox="0 0 9 9" width={size} height={size} className={className} shapeRendering="crispEdges" fill="currentColor" aria-hidden>
      {rows.flatMap((r, y) => [...r].map((c, x) => c === '#' && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />))}
    </svg>
  );
}

// his face as a red LED matrix; the lights scatter from the cursor and settle back
export function DotFace({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!, N = 76, SIZE = 760, STEP = SIZE / N;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dots: { x: number; y: number; r: number; dx: number; dy: number }[] = [], mx = -999, my = -999, raf = 0;
    cv.width = cv.height = SIZE;
    const draw = () => {
      let moving = false;
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = '#ff4433';
      for (const d of dots) {
        const ox = d.x + d.dx - mx, oy = d.y + d.dy - my, L = Math.hypot(ox, oy), push = L < 90 && L > 0 ? (90 - L) / 90 * 7 : 0;
        if (push) { d.dx += ox / L * push; d.dy += oy / L * push; }
        d.dx *= .86; d.dy *= .86;
        if (Math.abs(d.dx) + Math.abs(d.dy) > .3) moving = true;
        ctx.beginPath(); ctx.arc(d.x + d.dx, d.y + d.dy, d.r, 0, 7); ctx.fill();
      }
      raf = moving ? requestAnimationFrame(draw) : 0;
    };
    const img = new Image();
    img.onload = () => {
      const s = document.createElement('canvas'); s.width = s.height = N;
      const c = s.getContext('2d', { willReadFrequently: true })!; c.drawImage(img, 0, 0, N, N);
      const px = c.getImageData(0, 0, N, N).data;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = (y * N + x) * 4;
        if (px[i + 3] < 128) continue;
        const lum = (px[i] * .3 + px[i + 1] * .6 + px[i + 2] * .1) / 255;
        dots.push({ x: (x + .5) * STEP, y: (y + .5) * STEP, r: .6 + Math.pow(lum, .9) * STEP * .62, dx: 0, dy: 0 });
      }
      draw();
    };
    img.src = '/portrait/rest.webp';
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width * SIZE; my = (e.clientY - b.top) / b.height * SIZE;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const leave = () => { mx = my = -999; };
    if (!still) { cv.addEventListener('pointermove', move); cv.addEventListener('pointerleave', leave); }
    return () => { img.onload = null; cancelAnimationFrame(raf); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerleave', leave); };
  }, []);
  return <canvas ref={ref} role="img" aria-label={label} className="aspect-square w-full touch-pan-y" />;
}
