import { useEffect, useState } from 'react';

// Hash routes, so any static host can serve deep links without rewrites.
export type Route = '/' | '/pro' | '/fun' | '/fun/hobbies' | '/fun/projects' | '/fun/favorites' | '/fun/programming';
const ROUTES: Route[] = ['/', '/pro', '/fun', '/fun/hobbies', '/fun/projects', '/fun/favorites', '/fun/programming'];

const read = (): Route => {
  const p = location.hash.replace(/^#/, '') || '/';
  return (ROUTES as string[]).includes(p) ? (p as Route) : '/';
};

export const go = (to: Route) => { location.hash = to; };

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}
