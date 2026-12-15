import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type ElementType, type ReactNode } from 'react';

const motionCache = new Map<ElementType, ElementType>();
const motionOf = (as: ElementType) => {
  if (!motionCache.has(as)) motionCache.set(as, motion.create(as as never) as ElementType);
  return motionCache.get(as)!;
};

export function FadeIn({ children, as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className, style }: {
  children?: ReactNode; as?: ElementType; delay?: number; duration?: number; x?: number; y?: number;
  className?: string; style?: React.CSSProperties;
}) {
  const M = motionOf(as);
  return (
    <M className={className} style={style} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </M>
  );
}

// Character-by-character scroll reveal: an invisible placeholder keeps layout, an absolute span fades in.
function Char({ c, i, n, p }: { c: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.2, 1]);
  return (
    <span className="relative">
      <span className="invisible">{c}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>{c}</motion.span>
    </span>
  );
}
export function AnimatedText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const chars = [...text];
  return (
    <p ref={ref} className={className} style={style}>
      {chars.map((c, i) => <Char key={i} c={c} i={i} n={chars.length} p={scrollYProgress} />)}
    </p>
  );
}

// The brief's Contact Me pill, re-coloured to ember (no purple).
export const emberPill: React.CSSProperties = {
  background: 'linear-gradient(123deg, #1A0B05 7%, #B4361C 37%, #E2763E 72%, #F2B544 100%)',
  boxShadow: '0px 4px 4px rgba(226, 118, 62, 0.25), 4px 4px 12px #B4361C inset',
  outline: '2px solid #fff', outlineOffset: -3,
};
