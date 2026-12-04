import React, { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X, Search, ChevronDown, ExternalLink, Gauge, Wind, Zap, Flag, BookOpen, MoveUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarScene from './CarScene.jsx';

gsap.registerPlugin(ScrollTrigger);

const glossary = [
  { term: 'Apex', group: 'Driving', definition: 'The innermost point of a cornering line. A driver generally aims to approach, clip and leave the apex while balancing speed, grip and exit position.' },
  { term: 'Downforce', group: 'Aerodynamics', definition: 'Aerodynamic force that pushes a car towards the track. It increases the tyre load available for cornering, while aerodynamic drag usually rises with it.' },
  { term: 'Dirty air', group: 'Aerodynamics', definition: 'The turbulent, disturbed wake behind a car. It can reduce the effectiveness of the following car’s aerodynamic surfaces and make close following harder.' },
  { term: 'DRS', group: 'Regulations', definition: 'Drag Reduction System: a driver-operated rear-wing adjustment used in designated conditions under the relevant season’s regulations. Its rules have changed over time.' },
  { term: 'ERS', group: 'Power unit', definition: 'Energy Recovery System. In modern hybrid F1 power units, electrical energy is recovered, stored and deployed as part of the powertrain.' },
  { term: 'Formation lap', group: 'Race craft', definition: 'The lap before the start, when drivers leave the grid, warm tyres and brakes, and return to their assigned grid positions.' },
  { term: ' parc fermé', group: 'Regulations', definition: 'A regulated period and set of conditions in which teams’ ability to work on cars is restricted, helping preserve technical compliance.' },
  { term: 'Porpoising', group: 'Aerodynamics', definition: 'A vertical bouncing behaviour that can occur when underfloor aerodynamic forces repeatedly build and collapse as the car travels at speed.' },
  { term: 'Undercut', group: 'Strategy', definition: 'A pit-stop strategy in which a driver stops earlier than a rival and uses fresh tyres and clear pace to try to gain track position.' },
  { term: 'VSC', group: 'Race control', definition: 'Virtual Safety Car. Drivers must respect a prescribed pace delta while race control neutralises the event without deploying a physical safety car.' }
];

const chapters = [
  { id: '01', title: 'The machine', subtitle: 'A car is a collection of compromises.', text: 'An F1 car is not simply an engine wrapped in bodywork. It is a tightly integrated system: chassis, suspension, tyres, brakes, cooling, electronics and aerodynamics all influence one another. A change that improves one area can create a cost somewhere else.', note: 'SYSTEMS THINKING' },
  { id: '02', title: 'The invisible grip', subtitle: 'Air becomes a working surface.', text: 'Wings and the shaped floor accelerate and redirect airflow. The resulting pressure distribution creates downforce, pressing the tyres into the circuit. More load can improve cornering potential, but the car must also manage drag, balance, ride height and turbulent air.', note: 'AERODYNAMICS' },
  { id: '03', title: 'Energy, twice', subtitle: 'Combustion and electrical power work together.', text: 'A modern Formula 1 power unit combines an internal-combustion engine with energy-recovery technology, energy storage and electric deployment. The challenge is not only peak output: teams must manage efficiency, temperatures, reliability and how energy is used across a lap.', note: 'POWER UNIT' },
  { id: '04', title: 'Four contact patches', subtitle: 'The tyres translate everything into motion.', text: 'Every acceleration, braking and cornering force passes through four small tyre contact patches. Tyre behaviour changes with temperature, load, pressure, construction, compound and wear. Finding the right operating window is central to both qualifying and race strategy.', note: 'TYRE DYNAMICS' }
];

const timeline = [
  { year: '1950', title: 'A world championship begins', body: 'The first FIA Formula One World Championship season establishes a global contest for drivers and constructors.' },
  { year: '1960s', title: 'The monocoque era', body: 'The adoption of the monocoque chassis changes how racing cars are structured, packaged and protected.' },
  { year: '1970s', title: 'Ground effect takes shape', body: 'Teams explore how the underside of a car can generate substantial aerodynamic load.' },
  { year: '1980s', title: 'Turbocharged power', body: 'Turbocharging pushes engine performance into a new technical frontier, alongside growing demands for control and reliability.' },
  { year: '1990s', title: 'Electronics and safety', body: 'Driver aids, data acquisition and safety development reshape the technical and sporting landscape.' },
  { year: '2014', title: 'Hybrid power units', body: 'The championship enters the hybrid turbo era, putting energy recovery and deployment at the centre of performance.' },
  { year: '2022', title: 'A new ground-effect generation', body: 'A revised aerodynamic philosophy aims to make cars less sensitive to the turbulent wake of the car ahead.' }
];

const sources = [
  { name: 'FIA — Formula One', detail: 'Sporting and technical regulations, official governing-body material.', url: 'https://www.fia.com/regulation/category/110' },
  { name: 'Formula 1 — Explainer archive', detail: 'Introductory explainers on cars, tyres, circuits and race procedures.', url: 'https://www.formula1.com/en/latest/all' },
  { name: 'Formula 1 — History', detail: 'Championship history, landmark seasons and archive features.', url: 'https://www.formula1.com/en/information' }
];

function SectionLabel({ children, number }) { return <div className="section-label"><span>{number}</span><span>{children}</span></div>; }

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['01','Overview','#overview'],['02','Engineering','#engineering'],['03','History','#history'],['04','Glossary','#glossary'],['05','Sources','#sources']];
  return <header className="site-header">
    <a className="wordmark" href="#top" aria-label="Formula home">F<span>/</span></a>
    <div className="header-center"><span>AN INDEPENDENT JOURNAL</span><span className="header-rule"/><span>EST. MMXXVI</span></div>
    <button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X size={19}/> : <Menu size={19}/>}<span>{open ? 'CLOSE' : 'INDEX'}</span></button>
    {open && <nav className="menu-panel" aria-label="Main navigation">{links.map(([n,label,href]) => <a key={n} href={href} onClick={() => setOpen(false)}><span>{n}</span>{label}<ArrowUpRight size={16}/></a>)}</nav>}
  </header>;
}

function Hero() {
  const titleRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title-line, .hero-deck, .hero-meta', { y: 26, opacity: 0, duration: 0.9, stagger: 0.11, ease: 'power3.out', delay: 0.15 });
      gsap.to('.hero-ghost', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }, titleRef);
    return () => ctx.revert();
  }, []);
  return <section className="hero" id="overview" ref={titleRef}>
    <div className="hero-topline"><span className="hero-kicker">A STUDY OF SPEED, SYSTEMS & SPORT</span><span className="hero-issue">VOL. 01&nbsp; / &nbsp;MOTORSPORT</span></div>
    <div className="hero-title-wrap">
      <div className="hero-ghost" aria-hidden="true">FORMULA</div>
      <h1 className="hero-title"><span className="hero-title-line">THE ART</span><span className="hero-title-line hero-title-second">OF <i>速度.</i></span></h1>
      <p className="hero-deck">A closer reading of the machines, minds and minute decisions that shape the world’s most demanding racing disciplines.</p>
    </div>
    <div className="hero-bottom"><div className="hero-meta"><span className="red-mark"/> ENGINEERING / HISTORY / RACECRAFT</div><a className="scroll-cue" href="#machine">SCROLL TO EXPLORE <ArrowDownRight size={16}/></a><span className="hero-index">01 — 05</span></div>
    <div className="hero-stripe" aria-hidden="true"><span/><span/><span/><span/><span/><span/><span/><span/></div>
  </section>;
}

function MachineSection() {
  const [view, setView] = useState('exterior');
  const details = {
    exterior: { title: 'A complete system', copy: 'The visible form is only the beginning. Under the bodywork, packaging decisions connect cooling, suspension geometry, energy systems and aerodynamic flow.' },
    aero: { title: 'Air shapes the lap', copy: 'The front wing, floor, sidepod surfaces and rear wing work as one aerodynamic package. Their job is to create useful load while managing drag and stability.' },
    chassis: { title: 'Structure under stress', copy: 'The survival cell forms the central structural core. Suspension links locate the wheels, while the floor and bodywork must maintain their intended relationship with the track.' }
  };
  return <section className="machine-section section-pad" id="machine">
    <div className="section-head"><SectionLabel number="01">THE MACHINE</SectionLabel><p className="section-aside">A modern single-seater is a tightly integrated engineering system. Explore its silhouette and the thinking behind it.</p></div>
    <div className="machine-grid">
      <div className="machine-copy"><p className="eyebrow">ANATOMY OF A SINGLE-SEATER</p><h2>Speed is<br/><em>engineered.</em></h2><p className="body-copy">Every surface has a job. Every kilogram matters. The car is developed as a system in which airflow, mechanical grip, energy and human control meet.</p>
        <div className="machine-tabs" role="tablist" aria-label="Car engineering views">{[['exterior','01 / Whole car'],['aero','02 / Aerodynamics'],['chassis','03 / Structure']].map(([id,label]) => <button key={id} role="tab" aria-selected={view===id} className={view===id?'active':''} onClick={() => setView(id)}>{label}<ArrowUpRight size={14}/></button>)}</div>
        <div className="machine-detail" role="tabpanel"><span>{details[view].title}</span><p>{details[view].copy}</p></div>
      </div>
      <div className="machine-visual"><div className="visual-topline"><span>FIG. 01 / CONCEPT STUDY</span><span>INTERACTIVE MODEL</span></div><Suspense fallback={<div className="scene-fallback">Loading 3D study…</div>}><CarScene/></Suspense><div className="visual-caption"><span>CONCEPTUAL OPEN-WHEEL RACE CAR</span><span>NOT A SPECIFIC TEAM MODEL</span></div><div className="visual-coordinate">45° 26′ 15.6″ N<br/>10° 58′ 03.6″ E</div></div>
    </div>
  </section>;
}

function EngineeringSection() {
  const [active, setActive] = useState(0);
  const activeChapter = chapters[active];
  const icons = [<Gauge/>,<Wind/>,<Zap/>,<Flag/>];
  return <section className="engineering-section section-pad" id="engineering">
    <div className="section-head"><SectionLabel number="02">THE ENGINEERING</SectionLabel><p className="section-aside">The physics is complicated. The principles can be understood, one system at a time.</p></div>
    <div className="engineering-intro"><h2>Four forces.<br/><em>One lap.</em></h2><p>Performance is not a single number. It is the result of managing competing forces across a circuit, in changing conditions, with limited time and finite resources.</p></div>
    <div className="chapter-layout"><div className="chapter-index">{chapters.map((chapter,i)=><button key={chapter.id} className={active===i?'selected':''} onClick={()=>setActive(i)}><span>{chapter.id}</span><span>{chapter.title}</span><ArrowUpRight size={15}/></button>)}</div>
      <article className="chapter-panel" key={active}><div className="chapter-icon">{icons[active]}</div><span className="eyebrow">{activeChapter.note}</span><h3>{activeChapter.subtitle}</h3><p>{activeChapter.text}</p><div className="chapter-foot"><span>FIELD NOTE / {activeChapter.id}</span><span>0{active+1} — 04</span></div></article>
      <div className="engineering-diagram"><div className="diagram-title">FORCES THROUGH A CORNER</div><svg viewBox="0 0 460 300" role="img" aria-label="Conceptual diagram showing a race car following a cornering line, with arrows for downforce, lateral grip and forward motion"><path d="M38 234 C90 220 120 65 242 65 S365 145 422 42" fill="none" stroke="#c8c3b8" strokeWidth="1.4" strokeDasharray="5 7"/><path d="M38 234 C90 220 120 65 242 65 S365 145 422 42" fill="none" stroke="#d62e24" strokeWidth="2.4"/><g transform="translate(230 65) rotate(-8)"><rect x="-35" y="-14" width="70" height="28" rx="5" fill="#262a27"/><rect x="-8" y="-11" width="22" height="22" rx="7" fill="#d62e24"/><circle cx="-24" cy="-17" r="8" fill="#151715"/><circle cx="24" cy="-17" r="8" fill="#151715"/><circle cx="-24" cy="17" r="8" fill="#151715"/><circle cx="24" cy="17" r="8" fill="#151715"/></g><path d="M230 28 V-2 M224 6 L230 -2 L236 6" stroke="#d62e24" strokeWidth="1.5" fill="none"/><path d="M271 65 H318 M310 59 L318 65 L310 71" stroke="#6d746d" strokeWidth="1.5" fill="none"/><path d="M230 65 V113 M224 105 L230 113 L236 105" stroke="#6d746d" strokeWidth="1.5" fill="none"/><text x="245" y="9" fontSize="10" fill="#77786f" fontFamily="DM Mono">DOWNFORCE</text><text x="326" y="69" fontSize="10" fill="#77786f" fontFamily="DM Mono">MOTION</text><text x="240" y="128" fontSize="10" fill="#77786f" fontFamily="DM Mono">LATERAL LOAD</text><text x="38" y="264" fontSize="10" fill="#77786f" fontFamily="DM Mono">IDEALISED CORNERING LINE</text></svg><p>Conceptual illustration only. Actual force balance varies with speed, setup, tyre condition and circuit geometry.</p></div>
    </div>
  </section>;
}

function HistorySection() {
  const [expanded, setExpanded] = useState(0);
  return <section className="history-section section-pad" id="history">
    <div className="section-head"><SectionLabel number="03">THE RECORD</SectionLabel><p className="section-aside">A short chronology of ideas that changed the shape of racing. Select a period to read the note.</p></div>
    <div className="history-title"><h2>Progress is<br/><em>never linear.</em></h2><p>Formula racing has repeatedly reinvented the relationship between speed, safety, technology and spectacle.</p></div>
    <div className="timeline">{timeline.map((item,i)=><div className={`timeline-item ${expanded===i?'open':''}`} key={item.year}><button className="timeline-trigger" onClick={()=>setExpanded(expanded===i?-1:i)} aria-expanded={expanded===i}><span className="timeline-year">{item.year}</span><span className="timeline-name">{item.title}</span><span className="timeline-plus">{expanded===i?'−':'+'}</span></button>{expanded===i&&<div className="timeline-body"><p>{item.body}</p><span>CHRONOLOGY NOTE / {String(i+1).padStart(2,'0')}</span></div>}</div>)}</div>
  </section>;
}

function GlossarySection() {
  const [query,setQuery] = useState('');
  const [group,setGroup] = useState('All');
  const groups = ['All',...new Set(glossary.map(x=>x.group))];
  const filtered = useMemo(()=>glossary.filter(item=>(group==='All'||item.group===group)&&(`${item.term} ${item.definition} ${item.group}`).toLowerCase().includes(query.toLowerCase())),[query,group]);
  return <section className="glossary-section section-pad" id="glossary">
    <div className="section-head"><SectionLabel number="04">THE LANGUAGE</SectionLabel><p className="section-aside">A working vocabulary for reading a race weekend with greater precision.</p></div>
    <div className="glossary-head"><h2>Know the<br/><em>language.</em></h2><p>Motorsport has a technical vocabulary shaped by engineering, race control and strategy. Search the index or filter by discipline.</p></div>
    <div className="glossary-tools"><label className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search terms or definitions…" aria-label="Search glossary"/><kbd>⌕</kbd></label><div className="filter-list" aria-label="Filter glossary by category">{groups.map(g=><button key={g} onClick={()=>setGroup(g)} className={group===g?'chosen':''}>{g}</button>)}</div></div>
    <div className="glossary-list" aria-live="polite">{filtered.map((item,i)=><article className="glossary-row" key={item.term}><span className="glossary-number">{String(i+1).padStart(2,'0')}</span><div><h3>{item.term.trim()}</h3><span className="glossary-group">{item.group}</span></div><p>{item.definition}</p><ArrowUpRight size={16}/></article>)}{filtered.length===0&&<div className="empty-state">No matching terms. Try a broader search or choose “All”.</div>}</div>
    <div className="glossary-count">SHOWING {filtered.length} OF {glossary.length} TERMS</div>
  </section>;
}

function SourcesSection() {
  return <section className="sources-section section-pad" id="sources"><div className="section-head"><SectionLabel number="05">FURTHER READING</SectionLabel><p className="section-aside">Use primary sources for current regulations and season-specific details.</p></div><div className="sources-layout"><h2>Go beyond<br/><em>the surface.</em></h2><div className="source-list">{sources.map((s,i)=><a key={s.name} href={s.url} target="_blank" rel="noreferrer"><span className="source-number">0{i+1}</span><span className="source-copy"><strong>{s.name}</strong><small>{s.detail}</small></span><ExternalLink size={17}/></a>)}</div></div><p className="source-disclaimer">Editorial note: this journal is an independent educational project and is not affiliated with Formula 1, the FIA, any team or any championship promoter. Technical rules and sporting procedures change; consult the relevant season’s official documents before relying on a regulation detail.</p></section>;
}

function Footer() { return <footer className="site-footer"><a className="footer-mark" href="#top">F<span>/</span></a><span>AN INDEPENDENT JOURNAL OF MOTORSPORT</span><span>© 2026 / FORMULA</span><span className="creator-credit">BY <strong>AARAV RATHOD</strong></span><a href="#top">BACK TO TOP ↑</a></footer>; }

export default function App() {
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('.section-head, .engineering-intro, .history-title, .glossary-head, .sources-layout').forEach(el=>gsap.from(el,{y:34,opacity:0,duration:0.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 86%',once:true}}));
      gsap.utils.toArray('.timeline-item, .glossary-row').forEach((el,i)=>gsap.from(el,{x:18,opacity:0,duration:0.55,delay:(i%5)*0.035,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
    });
    return ()=>ctx.revert();
  },[]);
  return <div id="top" className="site-shell"><Header/><main><Hero/><MachineSection/><EngineeringSection/><HistorySection/><GlossarySection/><SourcesSection/></main><Footer/></div>;
}
