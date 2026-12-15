// Everything the site says about Pranav lives here.

export const me = {
  first: 'Pranav',
  full: 'Srikakulam Venkat Pranav Guptha',
  tag: 'SVPG-10',
  school: 'ECE · SRM IST, Chennai',
  line: 'an ece student building in vlsi, machine learning and the web',
  github: 'https://github.com/svpg10',
  linkedin: 'https://www.linkedin.com/in/svpg-vlsi',
  email: 'svpgsuma2304@gmail.com',
  resume: '',   // put the PDF in public/ and set this to '/resume.pdf'
};

// from their LinkedIn summary
export const about = {
  lead: 'I’m focused on digital VLSI and working toward an RTL design internship, with a parallel interest in IC packaging.',
  parts: [
    { t: 'Learning now', d: 'Verilog HDL, SystemVerilog, CMOS fundamentals and RTL-to-gate concepts, with early hands-on time in ModelSim/QuestaSim and Xilinx Vivado.' },
    { t: 'IC packaging', d: 'Substrates, wire bonding, flip-chip connections, and thermal and mechanical limits. I want to understand how packaging choices affect chip integration and reliability.' },
    { t: 'Software', d: 'Project Zenith (The Celestial Eye) and TaxSense, an income-tax filing assistant. I also use AI-assisted workflows to build websites and tools.' },
  ],
  seeking: 'Looking for RTL design or IC packaging internships. Open to relocating.',
};

// unfinished work, shown as still loading. Change the text here as things move on.
export const compiling = [
  { what: 'A paper on VLSI with memristor devices', state: 'almost written' },
  { what: 'A project joining VLSI and machine learning', state: 'being built' },
  { what: 'A machine learning paper', state: 'about to start' },
];

export const skills = [
  { area: 'VLSI', items: ['VLSI design', 'SystemVerilog', 'Verilog', 'CMOS circuits', 'Memristor devices', 'Thin-film deposition', 'ModelSim / QuestaSim', 'Xilinx Vivado', 'IC packaging (learning)'] },
  { area: 'Machine learning', items: ['Python', 'NumPy', 'Neural networks', 'Model training', 'ML for VLSI'] },
  { area: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML and CSS', 'Tailwind CSS', 'Three.js'] },
  { area: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'Python', 'C#', 'REST APIs'] },
];

export type Project = {
  id: string; name: string; kind: string; blurb: string;
  stack: string[]; live?: string; code: string; shot?: string; note?: string;
  why?: string; honest?: string; limits?: string;   // the case study, condensed from the README
};
const repo = (r: string) => `${me.github}/${r}`;
// The first three are the ones he picked as his best. Blurbs follow each repository's README.
export const projects: Project[] = [
  { id: 'taxsense', name: 'TaxSense', kind: 'Tax tool · hackathon', shot: 'taxsense',
    blurb: 'A free tax estimator for salaried people in India (AY 2026-27). Add your Form 16, compare the old and new regimes side by side and find deductions you have not claimed.',
    stack: ['React', 'TypeScript', 'Express'], code: repo('TAXSENSE'),
    why: 'Which regime is cheaper, how much of 80C is used, ITR-1 or ITR-2? The tax portal asks for numbers without explaining them. TaxSense answers on your own device, with no account.',
    honest: 'No language model decides a number. The tax maths is plain code with a test for every rule.',
    limits: 'Rules cover AY 2026-27 only. Scanned Form 16 files need the optional AI reading or typed figures.',
    note: 'the old vs new answer, on one card' },
  { id: 'zenith', name: 'Zenith', kind: 'Live 3D sky map', shot: 'zenith',
    blurb: 'Shows the space station, planets, bright stars and constellations on a 3D Earth and a sky chart for the exact spot where you are standing.',
    stack: ['React', 'TypeScript', 'Node.js'], code: repo('Project--zenith'),
    why: 'Most sky apps show a flat star map or a wall of orbital numbers. Zenith starts from the question people ask when they look up: what is that, and can I see it tonight?',
    honest: 'Sun, Moon and planet positions come from an astronomy library, and the station is propagated with SGP4.',
    limits: 'Satellites other than the space station follow modelled orbits, not live tracking.',
    note: 'drag the globe, pick where you stand' },
  { id: 'explain', name: 'Explain This Repo', kind: 'Developer tool', shot: 'explain',
    blurb: 'Paste a public GitHub link: what the project does, how to run it, which files to read first and which issue to pick.',
    stack: ['TypeScript', 'React'], live: 'https://explain-this-repo-lac.vercel.app', code: repo('explain-this-repo'),
    why: 'Opening an unfamiliar codebase is the hardest part of contributing to it. This puts what it is, how to run it, where to read and what to pick on one page.',
    honest: 'A run command is shown only if the README has it, and a file is suggested only if it exists in the repository.',
    limits: 'Public repositories only, and only the start of the README and file list are read.',
    note: 'the route, drawn as a transit map' },
  { id: 'cvd', name: 'CVD Studio', kind: 'Semiconductor simulation',
    blurb: 'Reactor modelling for LPCVD batch furnaces. Run a deposition and see how thick the film comes out on every wafer, using a reduced-order model with a Python solver.',
    stack: ['Python', 'FastAPI', 'Next.js'], code: repo('CVD--STUDIO'),
    why: 'In an LPCVD furnace the gas gets used up as it flows past the wafers, so the far end grows thinner films. Full CFD is slow and hard to set up; this solves a reduced model in seconds to minutes.',
    honest: 'Backend tests check the numbers against analytic solutions and mass balance, not only that the code runs.',
    limits: 'A 2-D axisymmetric model, not full 3-D CFD. Some film constants are defaults to replace with measured ones.' },
  { id: 'silicon', name: 'SiliconSetu', kind: 'Semiconductor guide',
    blurb: 'An independent guide to India’s semiconductor ecosystem for students and early startups, with every fact linked to its official source.',
    stack: ['TypeScript'], code: repo('SiliconSetu'),
    why: 'Facts about India’s chip programme are scattered across press releases, gazette PDFs and government portals. A student or a small startup cannot easily tell what is open to them.',
    honest: 'Every fact links to its official source. It is not a government site.' },
  { id: 'claim', name: 'ClaimNirnay', kind: 'Insurance checker',
    blurb: 'Upload a rejected health-insurance claim letter and see whether the rejection looks challengeable and whether you can take it to the Ombudsman.',
    stack: ['TypeScript'], live: 'https://claimnirnay.vercel.app', code: repo('ClaimNirnay'),
    why: 'When a health claim is rejected, most people don’t know whether the reason holds up or how long they have to complain.',
    honest: 'It gives information, not legal advice, and never predicts the outcome.' },
  { id: 'skillbox', name: 'Skillbox', kind: 'Windows app · on-device AI',
    blurb: 'A little robot on your desktop that finds the right AI skill from a plain description. The language model runs offline.',
    stack: ['C#', 'Embeddings'], code: repo('skill-box-') },
  { id: 'whatif', name: 'WhatIf', kind: 'Decision simulator',
    blurb: 'Describe one choice, follow three possible timelines and compare the trade-offs.',
    stack: ['JavaScript', 'Node.js'], live: 'https://whatif-red.vercel.app', code: repo('whatif'),
    why: 'Big decisions are usually argued from a single imagined future. This makes you look at three, side by side, with every assumption written down.',
    honest: 'AI writes the custom scenarios, and explicit equations run the simulation. It is not a forecast.' },
  { id: 'slides', name: 'CVD Slides', kind: 'Semiconductor deck',
    blurb: 'A web slide deck on chemical vapour deposition.',
    stack: ['HTML'], live: 'https://ssdslides.vercel.app', code: repo('ssd_slides') },
];
