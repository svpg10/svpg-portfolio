import { ArrowLeft, Download, Github, Linkedin, Mail, Plus } from 'lucide-react';
import { go } from '../router';
import { about, compiling, me, projects, skills, type Project } from '../data';
import { DotFace, Pix } from './proBits';
import './pro.css';

const SHELL = 'mx-auto w-full max-w-6xl px-5 sm:px-8';
const EXT = { target: '_blank', rel: 'noopener' } as const;
const BTN = 'mono inline-flex min-h-[44px] items-center gap-2 border-2 border-current px-5 text-sm font-bold';
const SECTIONS = [['who', 'me'], ['now', 'now'], ['work', 'work'], ['resume', 'resume'], ['about', 'stack'], ['contact', 'contact']];
const WORDS = ['VLSI', 'Machine learning', 'Frontend', 'Backend'];
const FOCUS = [
  ['VLSI', 'Devices, how chips are made, and memristors. One of the two things I am most curious about.'],
  ['Machine learning', 'The other one. I am learning it by building with it, including where it meets VLSI.'],
  ['Frontend and backend', 'Screens in React, APIs in Node and FastAPI, data and deploy, all in one repository.'],
];

function jump(id: string) {   // the hash belongs to the router, so scroll by hand
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
}

function Strip({ back }: { back?: boolean }) {
  const run = [...WORDS, ...WORDS].map((w, i) => <span key={i} className="px-4">{w} <span aria-hidden>✳</span></span>);
  return (
    <div className={`strip huge py-2 text-5xl sm:text-7xl ${back ? 'back' : ''}`} aria-hidden>
      <div>{run}{run}</div>
    </div>
  );
}

function Print({ p }: { p: Project }) {
  return (
    <figure className="relative mx-auto w-full max-w-md -rotate-1 self-start bg-white p-3 pb-2 shadow-xl shadow-black/40">
      <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-2 bg-[#ffdd57]/80" />
      <img src={`/shots/${p.shot}.webp`} alt={`Screenshot of ${p.name}`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
      <figcaption className="hand pt-2 text-center text-2xl text-[#18181a]">{p.note ?? p.name}</figcaption>
    </figure>
  );
}

// a file in the index; opening it shows its case study as a terminal panel
function Row({ p }: { p: Project }) {
  const points = [['why it exists', p.why], ['how it stays honest', p.honest], ['limits', p.limits]].filter(x => x[1]);
  return (
    <details className="group border-b-2 border-[#18181a]">
      <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-x-4 py-4 sm:gap-x-6 [&::-webkit-details-marker]:hidden">
        <Pix id={p.id} size={40} />
        <span className="min-w-0 md:flex md:items-baseline md:justify-between md:gap-6">
          <h3 className="huge break-words text-4xl group-hover:text-[#c81f0f] sm:text-6xl">{p.name}</h3>
          <span className="mono block text-xs text-[#4c4c55] md:text-right">{p.kind}<br />{p.stack.join(', ')}</span>
        </span>
        <Plus size={28} className="transition-transform group-open:rotate-45" />
      </summary>
      <div className={`mb-8 mt-2 grid gap-8 bg-[#18181a] p-5 text-[#ecebe6] sm:p-8 ${p.shot ? 'lg:grid-cols-[1fr_26rem]' : ''}`}>
        <div className="max-w-xl">
          <p className="text-lg leading-relaxed">{p.blurb}</p>
          {points.map(([t, d]) => (
            <div key={t} className="mt-5">
              <h4 className="mono text-sm font-bold text-[#ff6a5c]">// {t}</h4>
              <p className="mt-1 leading-relaxed text-[#b9b8b2]">{d}</p>
            </div>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            {p.live && <a href={p.live} {...EXT} className={`${BTN} !border-[#ff4433] bg-[#ff4433] text-[#18181a]`} aria-label={`Open ${p.name}`}>Open the site</a>}
            <a href={p.code} {...EXT} className={`${BTN} hover:bg-white/10`} aria-label={`${p.name} code on GitHub`}><Github size={16} /> Code</a>
          </div>
        </div>
        {p.shot && <Print p={p} />}
      </div>
    </details>
  );
}

function Resume() {
  if (me.resume) return (
    <>
      {/* phones don't render a PDF inside a page, so they get the button only */}
      <iframe src={me.resume} title="Resume" className="mb-6 hidden h-[75vh] w-full border-2 border-[#18181a] md:block" />
      <a href={me.resume} {...EXT} className={BTN}><Download size={16} /> Open my resume (PDF)</a>
    </>
  );
  return (
    <div className="flex flex-col items-center gap-6">
      <Pix id="resume" size={96} />
      <p className="pix text-3xl sm:text-5xl">My resume is coming soon.</p>
      <p className="max-w-md text-lg">Until then, LinkedIn has my background, or email me and ask.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={me.linkedin} {...EXT} className={`${BTN} hover:bg-black/10`}><Linkedin size={16} /> LinkedIn</a>
        <a href={`mailto:${me.email}`} className={`${BTN} hover:bg-black/10`}><Mail size={16} /> Email me</a>
      </div>
    </div>
  );
}

export default function Pro() {
  return (
    <div className="pro antialiased">
      <header className="sticky top-0 z-20 border-b border-white/15 bg-[#18181a]">
        <nav className="mono flex h-12 items-stretch text-xs sm:text-sm">
          <button onClick={() => go('/')} aria-label="Back to the home page" className="flex min-w-[44px] items-center justify-center border-r border-white/15 hover:text-[#ff4433]"><ArrowLeft size={16} /></button>
          <span className="hidden items-center border-b-2 border-[#ff4433] px-4 sm:flex">pranav.v</span>
          <div className="ml-auto flex">
            {SECTIONS.map(([id, label]) => <button key={id} onClick={() => jump(id)} aria-label={id === 'resume' ? 'Resume' : undefined} className="px-3 text-white/70 hover:bg-white/10 hover:text-white">{label}</button>)}
          </div>
        </nav>
      </header>

      <section className="grid-bg relative overflow-hidden pl-11">
        <div className="gutter" aria-hidden>{Array.from({ length: 60 }, (_, i) => i + 1).join('\n')}</div>
        <div className={`${SHELL} grid items-center gap-6 py-12 lg:grid-cols-[1.25fr_1fr] lg:py-16`}>
          <div>
            <p className="mono mb-5 text-sm text-[#ff6a5c]">// {me.full}, ECE at SRM IST, Chennai</p>
            <h1 className="huge text-[clamp(3.25rem,min(8vw,14vh),7.5rem)]">VLSI,<br />machine learning<br />and the web</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#c9c8c2]">I’m an electronics student who likes building in all three. Still learning, mostly by making things.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => jump('work')} className={`${BTN} !border-[#ff4433] bg-[#ff4433] text-[#18181a]`}>See my work</button>
              <button onClick={() => jump('resume')} className={`${BTN} hover:bg-white/10`}>My resume</button>
            </div>
          </div>
          <DotFace label={`${me.first}, drawn in red dots`} />
        </div>
      </section>

      <div className="bg-[#ff4433] py-3 text-[#18181a]"><Strip /><Strip back /></div>

      <section className="paper py-16 sm:py-24" aria-labelledby="who">
        <div className={SHELL}>
          <h2 id="who" className="huge scroll-mt-16 text-[clamp(3.5rem,11vw,8.5rem)]">About me</h2>
          <p className="mt-6 max-w-3xl text-2xl font-medium leading-snug sm:text-3xl">{about.lead}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {about.parts.map(x => (
              <div key={x.t} className="border-t-2 border-[#18181a] pt-4">
                <h3 className="mono text-sm font-bold text-[#c81f0f]">// {x.t}</h3>
                <p className="mt-2 leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="hand mt-10 text-3xl">{about.seeking}</p>
          <a href={me.linkedin} {...EXT} className={`${BTN} mt-6 hover:bg-black/10`}><Linkedin size={16} /> Read it on LinkedIn</a>
        </div>
      </section>

      <section className="grid-bg py-16 sm:py-20" aria-labelledby="now">
        <div className={SHELL}>
          <h2 id="now" className="huge scroll-mt-16 text-[clamp(3.5rem,11vw,8.5rem)]">Still compiling</h2>
          <p className="mono mt-3 text-sm text-[#b9b8b2]">// not finished yet</p>
          <ul className="mt-8 border-t border-white/20">
            {compiling.map((c, i) => (
              <li key={c.what} className="grid gap-3 border-b border-white/20 py-6 md:grid-cols-[1fr_20rem] md:items-center md:gap-8">
                <p className="text-xl font-medium sm:text-2xl">{c.what}</p>
                <div>
                  <p className="pix mb-2 text-lg text-[#ff6a5c]">{c.state}<span aria-hidden>...</span></p>
                  <div className="loading" aria-hidden><span style={{ animationDelay: `${-i * .7}s` }} /></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="paper py-16 sm:py-24" aria-labelledby="work">
        <div className={SHELL}>
          <h2 id="work" className="huge scroll-mt-16 text-[clamp(5rem,18vw,15rem)]">Work</h2>
          <p className="hand mb-6 text-3xl">open a file, read its short story</p>
          <div className="border-t-2 border-[#18181a]">{projects.map(p => <Row key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="bg-[#d9ef4a] py-20 text-center text-[#18181a]" aria-labelledby="resume">
        <div className={SHELL}>
          <h2 id="resume" className="huge mb-10 scroll-mt-16 text-[clamp(4rem,14vw,11rem)]">Resume</h2>
          <Resume />
        </div>
      </section>

      <section className="grid-bg py-20" aria-labelledby="about">
        <div className={SHELL}>
          <h2 id="about" className="huge scroll-mt-16 text-[clamp(5rem,18vw,15rem)] text-[#c9c8c2]">Stack</h2>
          <div className="mono grid gap-x-6 gap-y-8 border-y border-dashed border-white/35 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(g => (
              <div key={g.area}>
                <h3 className="mb-3 font-bold uppercase text-[#ff6a5c]">{g.area}</h3>
                <ul className="space-y-2">{g.items.map(i => <li key={i}>/ {i}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FOCUS.map(([t, d]) => (
              <div key={t} className="border border-white/25 bg-[#18181a] p-6">
                <h3 className="mono text-sm font-bold text-[#ff6a5c]">{t}</h3>
                <p className="mt-3 leading-relaxed text-[#c9c8c2]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-[#ff4433] py-20 text-[#18181a]" aria-labelledby="contact">
        <div className={`${SHELL} text-center`}>
          <h2 id="contact" className="huge extrude scroll-mt-16 !leading-[1] text-[clamp(5rem,20vw,16rem)] text-[#f3eee3]">Say hello</h2>
          <p className="mx-auto mb-8 mt-8 max-w-md text-lg font-medium">I’m happy to talk about VLSI, machine learning and building for the web.</p>
          <p className="mono mb-6 select-all break-all text-base font-bold sm:text-xl">{me.email}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={`mailto:${me.email}`} className={`${BTN} !border-[#18181a] bg-[#18181a] text-[#f3eee3]`}><Mail size={16} /> Email me</a>
            <a href={me.linkedin} {...EXT} className={`${BTN} hover:bg-black/10`}><Linkedin size={16} /> LinkedIn</a>
            <a href={me.github} {...EXT} className={`${BTN} hover:bg-black/10`}><Github size={16} /> GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
