import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { FadeIn } from '../components/ui';
import { mountFace } from '../portrait/engine';
import { go } from '../router';
import { roar } from '../tiger';
import { me } from '../data';

function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => mountFace(ref.current!), []);
  return (
    <div className="hero-portrait-wrap" id="magnetWrap" ref={ref}>
      <FadeIn delay={0.6} y={30} className="hero-portrait-inner">
        <img id="faceFallback" src="/portrait/rest.webp" alt="Pranav" draggable={false} />
        <canvas id="faceGl" aria-hidden="true" />
        <div id="faceProps" aria-hidden="true">
          <svg id="faceFly" viewBox="0 0 32 32"><path className="wing" d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z" /><path className="wing r" d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z" /><ellipse cx="16" cy="19.500" rx="4" ry="6.500" /><circle cx="16" cy="11.500" r="3.300" /></svg>
          <svg id="faceHand" viewBox="0 0 32 32"><path className="open" d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z" /><path className="grab" d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z" /></svg>
        </div>
      </FadeIn>
    </div>
  );
}

const links = [
  { label: 'LinkedIn', href: me.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: me.github, Icon: Github },
  { label: 'Email', href: `mailto:${me.email}`, Icon: Mail },
];
const choices = (
  <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center">
    <div className="flex gap-2">
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} aria-label={label} title={label} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
          className="grid h-11 w-11 place-items-center rounded-full border border-[#D7E2EA]/60 bg-[#0C0C0C]/75 text-[#D7E2EA] backdrop-blur transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 sm:h-12 sm:w-12">
          <Icon size={18} />
        </a>
      ))}
    </div>
    <button onClick={() => go('/pro')}
      className="group flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-8 sm:py-3.5 sm:text-sm md:text-base">
      Professional <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
    </button>
    <button onClick={() => { roar(); go('/fun'); }}
      className="rounded-full bg-[#D7E2EA] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#0C0C0C] transition-colors hover:bg-white sm:px-8 sm:py-3.5 sm:text-sm md:text-base">
      Fun
    </button>
  </div>
);

export default function Landing() {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] flex-col" style={{ overflow: 'clip' }}>
      <div className="overflow-hidden">
        <FadeIn as="h1" delay={0.15} y={40}
          className="hero-heading mt-6 w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[12.4vw] sm:mt-4 sm:text-[12.9vw] md:-mt-5 md:text-[13.6vw] lg:text-[14.6vw]">
          Hi, i&apos;m pranav
        </FadeIn>
      </div>

      <Portrait />

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn as="p" delay={0.35} y={20}
          className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[280px]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
          {me.line}
        </FadeIn>
        <FadeIn delay={0.5} y={20}>{choices}</FadeIn>
      </div>
    </section>
  );
}
