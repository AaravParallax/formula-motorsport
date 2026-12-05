import React, { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X, Search, ChevronDown, ExternalLink, Gauge, Wind, Zap, Flag, BookOpen, MoveUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CarScene from './CarScene.jsx';
import { createPortal } from 'react-dom';
import F1Story from './F1Story.jsx';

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
  const menuRef = useRef(null);

 const links = [
  ['01', 'Overview', '#overview', 'THE OPENING'],
  ['02', 'The machine', '#machine', 'ENGINEERING STUDY'],
  ['03', 'Engineering', '#engineering', 'THE PRINCIPLES'],
  ['04', 'The story', '#story', '75 YEARS OF FORMULA ONE'],
  ['05', 'History', '#history', 'THE ARCHIVE'],
  ['06', 'Strategy lab', '#strategy', 'RACE ENGINEERING'],
  ['07', 'Glossary', '#glossary', 'THE LANGUAGE'],
  ['08', 'Sources', '#sources', 'FURTHER READING']
];

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = 'hidden';

    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', handleKey);

    const items = menuRef.current?.querySelectorAll('.menu-link');

    if (items?.length) {
      gsap.fromTo(
        items,
        { y: 35, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.7,
          stagger: 0.09,
          ease: 'power4.out',
          delay: 0.15
        }
      );
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  
return (
  <>
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Formula home">
        F<span>/</span>
      </a>

      <div className="header-center">
        <span>AN INDEPENDENT JOURNAL</span>
        <span className="header-rule" />
        <span>EST. MMXXVI</span>
      </div>

      <button
        className={`menu-toggle ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
      >
        {open ? <X size={19} /> : <Menu size={19} />}
        <span>{open ? 'CLOSE' : 'INDEX'}</span>
      </button>
    </header>

    {open && createPortal(
      <div className="menu-overlay">
        <button
          className="menu-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation"
        />

        <nav className="menu-panel" ref={menuRef} aria-label="Main navigation">
          <div className="menu-heading">
            <span>THE FORMULA INDEX</span>
            <span>VOL. 01 / 2026</span>
          </div>

          <div className="menu-links">
            {links.map(([number, label, href, description]) => (
              <a
                className="menu-link"
                href={href}
                key={number}
                onClick={closeMenu}
              >
                <span className="menu-link-number">{number}</span>
                <span className="menu-link-main">
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight className="menu-link-arrow" size={23} />
              </a>
            ))}
          </div>

          <div className="menu-footer">
            <span>PRECISION IN EVERY DETAIL.</span>
            <span>FORMULA / INDEPENDENT JOURNAL</span>
          </div>
        </nav>
      </div>,
      document.body
    )}
  </>
);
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
  const gridRef = useRef(null);
  const activeRef = useRef('exterior');

  const details = {
    exterior: {
      title: 'A complete system',
      copy: 'The visible form is only the beginning. Under the bodywork, packaging decisions connect cooling, suspension geometry, energy systems and aerodynamic flow.',
      number: '01',
      label: 'THE COMPLETE MACHINE'
    },
    aero: {
      title: 'Air shapes the lap',
      copy: 'The front wing, floor, sidepod surfaces and rear wing work as one aerodynamic package. Their job is to create useful load while managing drag and stability.',
      number: '02',
      label: 'AERODYNAMIC SYSTEMS'
    },
    chassis: {
      title: 'Structure under stress',
      copy: 'The survival cell forms the central structural core. Suspension links locate the wheels, while the floor and bodywork must maintain their intended relationship with the track.',
      number: '03',
      label: 'CHASSIS ENGINEERING'
    }
  };

  const changeView = (next) => {
    activeRef.current = next;
    setView(next);
  };

  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const trigger = ScrollTrigger.create({
          trigger: gridRef.current,
          start: 'top top+=105',
          end: '+=1080',
          pin: gridRef.current,
          pinSpacing: true,
          pinType: 'transform',
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,

          onUpdate: (self) => {
            const next =
              self.progress < 0.34
                ? 'exterior'
                : self.progress < 0.67
                  ? 'aero'
                  : 'chassis';

            if (activeRef.current !== next) {
              activeRef.current = next;
              setView(next);
            }
          }
        });

        return () => trigger.kill();
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section className="machine-section section-pad" id="machine">

      <div className="section-head">
        <SectionLabel number="01">THE MACHINE</SectionLabel>
        <p className="section-aside">
          A modern single-seater is a tightly integrated engineering
          system. Explore its silhouette and the thinking behind it.
        </p>
      </div>

      <div className="machine-grid" ref={gridRef}>

        <div className="machine-copy">

          <p className="eyebrow">
            ANATOMY OF A SINGLE-SEATER
          </p>

          <h2>
            Speed is<br />
            <em>engineered.</em>
          </h2>

          <p className="body-copy">
            Every surface has a job. Every kilogram matters.
            The car is developed as a system in which airflow,
            mechanical grip, energy and human control meet.
          </p>

          <div
            className="machine-tabs"
            role="tablist"
            aria-label="Car engineering views"
          >
            {[
              ['exterior', '01 / Whole car'],
              ['aero', '02 / Aerodynamics'],
              ['chassis', '03 / Structure']
            ].map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={view === id}
                className={view === id ? 'active' : ''}
                onClick={() => changeView(id)}
              >
                {label}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>

          <div
            className="machine-detail"
            role="tabpanel"
            key={view}
          >
            <span>{details[view].title}</span>
            <p>{details[view].copy}</p>
          </div>

          <div className="machine-scroll-state">
            <span>{details[view].label}</span>
            <span>{details[view].number} / 03</span>
          </div>

        </div>

        <div className="machine-visual">

          <div className="visual-topline">
            <span>FIG. 01 / CONCEPT STUDY</span>
            <span>INTERACTIVE MODEL</span>
          </div>

          <Suspense
            fallback={
              <div className="scene-fallback">
                Loading 3D study…
              </div>
            }
          >
            <CarScene />
          </Suspense>

          <div className="visual-caption">
            <span>CONCEPTUAL OPEN-WHEEL RACE CAR</span>
            <span>NOT A SPECIFIC TEAM MODEL</span>
          </div>

          <div className="visual-coordinate">
            45° 26′ 15.6″ N<br />
            10° 58′ 03.6″ E
          </div>

        </div>

      </div>
    </section>
  );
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


function StrategyLab() {
  const [laps, setLaps] = useState(30);
  const [degradation, setDegradation] = useState(0.12);
  const [pitLoss, setPitLoss] = useState(22);
  const [pace, setPace] = useState(90);

  const oneStop = pace * laps +
    (degradation * laps * (laps - 1)) / 2 +
    pitLoss;

  const firstStint = Math.floor(laps / 2);
  const secondStint = laps - firstStint;

  const twoStop =
    pace * laps +
    (degradation * firstStint * (firstStint - 1)) / 2 +
    (degradation * secondStint * (secondStint - 1)) / 2 +
    pitLoss * 2;

  const difference = Math.abs(oneStop - twoStop);
  const faster = oneStop < twoStop ? 'ONE-STOP' : 'TWO-STOP';

  const format = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(1);
    return `${mins}:${secs.padStart(4, '0')}`;
  };

  return (
    <section className="strategy-lab section-pad" id="strategy">
      <div className="section-head">
        <SectionLabel number="06">THE STRATEGY LAB</SectionLabel>
        <p className="section-aside">
          Change the variables. Study the trade-offs.
        </p>
      </div>

      <div className="strategy-heading">
        <div>
          <span className="eyebrow">RACE ENGINEERING / INTERACTIVE MODEL</span>
          <h2>Every second<br /><em>has a cost.</em></h2>
        </div>
        <p>
          A simplified mathematical model comparing two pit-stop
          approaches. Real race strategy also depends on traffic,
          tyre compounds, weather, safety cars and many other factors.
        </p>
      </div>

      <div className="strategy-layout">
        <div className="strategy-controls">
          <label>
            <span>RACE DISTANCE</span>
            <strong>{laps} LAPS</strong>
          </label>
          <input
            type="range"
            min="10"
            max="70"
            step="5"
            value={laps}
            onChange={e => setLaps(Number(e.target.value))}
          />

          <label>
            <span>BASE LAP TIME</span>
            <strong>{pace.toFixed(1)} SEC</strong>
          </label>
          <input
            type="range"
            min="70"
            max="120"
            step="0.5"
            value={pace}
            onChange={e => setPace(Number(e.target.value))}
          />

          <label>
            <span>TYRE DEGRADATION</span>
            <strong>{degradation.toFixed(2)} SEC / LAP</strong>
          </label>
          <input
            type="range"
            min="0.02"
            max="0.30"
            step="0.01"
            value={degradation}
            onChange={e => setDegradation(Number(e.target.value))}
          />

          <label>
            <span>PIT-LANE TIME LOSS</span>
            <strong>{pitLoss} SEC</strong>
          </label>
          <input
            type="range"
            min="12"
            max="35"
            step="1"
            value={pitLoss}
            onChange={e => setPitLoss(Number(e.target.value))}
          />

          <button
            className="strategy-reset"
            onClick={() => {
              setLaps(30);
              setDegradation(0.12);
              setPitLoss(22);
              setPace(90);
            }}
          >
            RESET PARAMETERS ↺
          </button>
        </div>

        <div className="strategy-results">
          <div className="strategy-result-top">
            <span>MODEL OUTPUT / 01</span>
            <span>ILLUSTRATIVE ONLY</span>
          </div>

          <div className="strategy-winner">
            <span>LOWER ESTIMATED TOTAL</span>
            <h3>{faster}</h3>
            <p>
              Estimated advantage: {difference.toFixed(1)} seconds
            </p>
          </div>

          <div className="strategy-comparison">
            <div>
              <span>ONE-STOP</span>
              <strong>{format(oneStop)}</strong>
              <small>1 pit stop</small>
            </div>
            <div>
              <span>TWO-STOP</span>
              <strong>{format(twoStop)}</strong>
              <small>2 pit stops</small>
            </div>
          </div>

          <div className="strategy-stint">
            <span>ILLUSTRATIVE TWO-STOP STINTS</span>
            <div>
              <i style={{ flex: firstStint }} />
              <i style={{ flex: secondStint }} />
            </div>
            <small>
              {firstStint} laps / {secondStint} laps
            </small>
          </div>

          <p className="strategy-note">
            The model assumes a simple linear increase in lap time
            from tyre degradation. It does not represent an actual
            Formula 1 team's strategy software.
          </p>
        </div>
      </div>
    </section>
  );
}


function PracticalVault() {
  const [selected, setSelected] = useState(null);

  const practicals = [
    { id: '01', name: 'Practical 01', file: null },
    { id: '02', name: 'Practical 02', file: null },
    { id: '03', name: 'Practical 03', file: null },
    { id: '04', name: 'Practical 04', file: null }
  ];

  const [visitor, setVisitor] = useState('');

  const emailSubject = `Practical code request — ${selected?.name || ''}`;

  const emailBody =
    `Aarav,\n\n` +
    `Please, I'm begging you. Release the practical code. 😭\n\n` +
    `Practical: ${selected?.name || ''}\n` +
    `Name: ${visitor}\n\n` +
    `I have officially exhausted my patience. Thanks!`;

  const emailLink =
    `mailto:aarav09.stmary@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <section className="practical-vault section-pad" id="practical-vault">
      <div className="section-head">
        <SectionLabel number="07">THE PRACTICAL VAULT</SectionLabel>
        <p className="section-aside">
          A dedicated archive for practical work.
        </p>
      </div>

      <div className="vault-heading">
        <span className="eyebrow">PRIVATE PADDOCK / ACADEMIC ARCHIVE</span>
        <h2>Work deserves<br /><em>its own archive.</em></h2>
        <p>
          Select a practical to view its output or request its code.
        </p>
      </div>

      <div className="vault-list">
        {practicals.map(item => (
          <article className="vault-row" key={item.id}>
            <span className="vault-number">{item.id}</span>
            <div className="vault-info">
              <h3>{item.name}</h3>
              <span>HTML PRACTICAL / OUTPUT ARCHIVE</span>
            </div>
            <button onClick={() => setSelected(item)}>
              SELECT <ArrowUpRight size={15} />
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div className="vault-detail">
          <button
            className="vault-close"
            onClick={() => setSelected(null)}
          >
            CLOSE ×
          </button>

          <span className="eyebrow">SELECTED / {selected.id}</span>
          <h3>{selected.name}</h3>

          {selected.file ? (
            <iframe
              title={selected.name}
              src={selected.file}
              className="practical-frame"
            />
          ) : (
            <div className="vault-placeholder">
              <span>OUTPUT NOT CONNECTED</span>
              <p>
                This practical's HTML file hasn't been added to the
                website yet. It will appear here once connected.
              </p>
            </div>
          )}

          <div className="vault-request">
            <h4>Need the practical code?</h4>
            <input
              value={visitor}
              onChange={e => setVisitor(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
            />

            <a
              href={emailLink}
              className="paddock-email-button"
              onClick={e => {
                if (!visitor.trim()) {
                  e.preventDefault();
                  alert('Enter your name first.');
                }
              }}
            >
              REQUEST PRACTICAL CODE ↗
            </a>
          </div>
        </div>
      )}
    </section>
  );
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
  const progressRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // GLOBAL READING PROGRESS
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25
          }
        }
      );

      // SECTION HEADER CHOREOGRAPHY
      gsap.utils.toArray('.section-head').forEach((el) => {
        gsap.fromTo(
          el,
          {
            y: 45,
            autoAlpha: 0,
            clipPath: 'inset(0 0 35% 0)'
          },
          {
            y: 0,
            autoAlpha: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.15,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              once: true
            }
          }
        );
      });

      // EDITORIAL TITLE REVEALS
      gsap.utils.toArray(
        '.engineering-intro h2, .history-title h2, .glossary-head h2, .sources-layout h2'
      ).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 55, skewY: 2, autoAlpha: 0 },
          {
            y: 0,
            skewY: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          }
        );
      });

      // MACHINE VISUAL ENTRANCE
      gsap.fromTo(
        '.machine-visual',
        {
          y: 65,
          scale: 0.94,
          clipPath: 'inset(8% 8% 8% 8%)'
        },
        {
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.machine-visual',
            start: 'top 85%',
            once: true
          }
        }
      );


      // ENGINEERING DIAGRAM REVEAL
      gsap.fromTo(
        '.engineering-diagram svg',
        { scale: 0.9, autoAlpha: 0, rotate: -2 },
        {
          scale: 1,
          autoAlpha: 1,
          rotate: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.engineering-diagram',
            start: 'top 82%',
            once: true
          }
        }
      );

      // TIMELINE SEQUENCE
      gsap.utils.toArray('.timeline-item').forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: 35, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: (i % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true
            }
          }
        );
      });

      // GLOSSARY EDITORIAL CASCADE
      gsap.utils.toArray('.glossary-row').forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: 28, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.65,
            delay: (i % 4) * 0.055,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              once: true
            }
          }
        );
      });

      // SOURCE LINKS
      gsap.fromTo(
        '.source-list a',
        { x: 30, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.13,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.source-list',
            start: 'top 85%',
            once: true
          }
        }
      );

    });

    return () => ctx.revert();
  }, []);

  return (
    <div id="top" className="site-shell">
      <div
        className="scroll-progress"
        ref={progressRef}
        aria-hidden="true"
      />

      <Header />

      <main>
        <Hero />
        <MachineSection />
        <EngineeringSection />
        <F1Story />
        <HistorySection />
        <StrategyLab />
        <GlossarySection />
        <SourcesSection />
      </main>

      <Footer />
    </div>
  );
          }

