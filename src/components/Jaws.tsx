import { useState } from 'react';
import { motion } from 'framer-motion';

// A tiger's mouth: two jaws slam shut over the screen, then open again. `onShut` fires while the
// screen is fully covered (swap what is underneath there), `onDone` once they are gone.
const teeth = (from: number) => Array.from({ length: 9 }, (_, i) => {
  const x = from + i * 12.5, long = i === 1 || i === 6 ? 19 : 11;
  return <path key={i} d={`M${x - 5} 81 L${x} ${81 + long} L${x + 5} 81 Z`} fill="#fff6e3" stroke="#1b0d05" strokeWidth=".7" />;
});

function Jaw({ top }: { top: boolean }) {
  return (
    <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={top ? undefined : { transform: 'scaleY(-1)' }} aria-hidden>
      <rect width="100" height="82" fill="#ff7a1a" />
      <path d="M0 6 L17 17 L0 22Z M0 36 L23 45 L0 54Z M0 66 L12 70 L0 76Z M100 8 L80 20 L100 25Z M100 39 L75 46 L100 56Z M100 67 L87 71 L100 77Z M31 0 L36 25 L41 0Z M59 0 L64 25 L69 0Z M46 0 L50 36 L54 0Z" fill="#1b0d05" />
      {top && <g>{[33, 67].map(x => <g key={x}><path d={`M${x - 9} 48 Q${x} 34 ${x + 9} 48 Q${x} 58 ${x - 9} 48Z`} fill="#ffe34d" stroke="#1b0d05" strokeWidth="1.4" /><ellipse cx={x} cy="47" rx="1.3" ry="7" fill="#1b0d05" /></g>)}
        <path d="M44 66 L56 66 L50 74Z" fill="#1b0d05" /></g>}
      <path d="M0 76 Q50 70 100 76 L100 83 L0 83Z" fill="#c2255c" />
      {teeth(top ? 0 : 6.25)}
    </svg>
  );
}

export default function Jaws({ onShut, onDone }: { onShut: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const jaw = (top: boolean) => (
    <motion.div className={`absolute -inset-x-8 h-[56%] ${top ? 'top-0' : 'bottom-0'}`}
      initial={{ y: top ? '-104%' : '104%' }} animate={{ y: open ? (top ? '-104%' : '104%') : '0%' }}
      transition={open ? { duration: 0.5, ease: [0.7, 0, 0.3, 1] } : { duration: 0.22, ease: [0.6, 0, 1, 0.7] }}
      onAnimationComplete={() => {
        if (!top) return;
        if (open) onDone(); else { onShut(); setTimeout(() => setOpen(true), 320); }
      }}>
      <Jaw top={top} />
    </motion.div>
  );
  return (
    <motion.div className="pointer-events-none fixed inset-0 z-[110] overflow-hidden" aria-hidden
      animate={{ x: open ? 0 : [0, 0, -16, 14, -9, 5, 0] }} transition={{ duration: 0.5 }}>
      {/* the dark of the mouth, so both rows of teeth show and nothing peeks through */}
      <motion.div className="absolute -inset-x-8 top-[38%] h-[24%] bg-[#33040f]" initial={{ scaleY: 0 }} animate={{ scaleY: open ? 0 : 1 }}
        transition={open ? { duration: 0.4, ease: [0.7, 0, 0.3, 1] } : { duration: 0.08, delay: 0.16 }} />
      {jaw(false)}{jaw(true)}
    </motion.div>
  );
}
