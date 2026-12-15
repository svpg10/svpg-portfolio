import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useRoute, type Route } from './router';
import Landing from './pages/Landing';
import { tiger } from './tiger';
import Jaws from './components/Jaws';
import Wipe from './components/Wipe';
import Intro from './components/Intro';

const Pro = lazy(() => import('./pages/Pro'));
const Fun = lazy(() => import('./pages/Fun'));

const PAGES = { '/': Landing, '/pro': Pro, '/fun': Fun };
// the fun side's own pages live inside <Fun>, which runs its own transitions between them
const base = (r: Route) => (r.startsWith('/fun') ? '/fun' : r) as keyof typeof PAGES;

export default function App() {
  const route = useRoute();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(route);
  const [intro, setIntro] = useState(true);
  const [busy, setBusy] = useState<'jaws' | 'dots' | null>(null);
  const clicked = useRef({ x: innerWidth / 2, y: innerHeight / 2 });

  useEffect(() => {
    const on = (e: PointerEvent) => { clicked.current = { x: e.clientX, y: e.clientY }; };
    addEventListener('pointerdown', on, true);
    return () => removeEventListener('pointerdown', on, true);
  }, []);

  // the wipe holds on to the functions it started with, so they read the address as it is now:
  // otherwise going back half way leaves the old page stuck under the new address
  const latest = useRef(route);
  latest.current = route;
  const change = () => { setShown(latest.current); scrollTo(0, 0); };
  const done = () => { setShown(latest.current); setBusy(null); };

  useEffect(() => {
    if (base(route) !== '/fun') tiger.pause();
    if (route === shown) return;
    // the fun side opens on its own black screen
    if (base(route) === base(shown)) setShown(route);
    else if (base(route) === '/fun' || reduced) change();
    else setBusy(base(shown) === '/fun' && route === '/' ? 'jaws' : 'dots');
  }, [route]); // eslint-disable-line react-hooks/exhaustive-deps

  if (intro) return <Intro onDone={() => setIntro(false)} />;

  const Page = PAGES[base(shown)];
  return (
    <main style={{ overflowX: 'clip', background: '#0C0C0C' }}>
      <Suspense fallback={<div className="h-screen" />}><Page key={base(shown)} /></Suspense>
      {busy === 'jaws' && <Jaws onShut={change} onDone={done} />}
      {busy === 'dots' && <Wipe from={clicked.current} onCovered={change} onDone={done} />}
    </main>
  );
}
