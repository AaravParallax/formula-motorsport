import React, { useEffect, useMemo, useState } from 'react';
import './circuit-lab.css';

const corners = [
  {
    id: '01',
    name: 'La Source',
    type: 'HAIRPIN',
    sector: 'SECTOR 01',
    description: 'A slow, tight corner where braking stability and a clean exit matter. The following acceleration zone rewards a controlled line.',
    x: 155, y: 350
  },
  {
    id: '02',
    name: 'Eau Rouge',
    type: 'UPHILL COMPLEX',
    sector: 'SECTOR 01',
    description: 'A sequence of direction changes that climbs uphill. The driver must balance commitment, grip and confidence through the compression.',
    x: 190, y: 220
  },
  {
    id: '03',
    name: 'Raidillon',
    type: 'BLIND CREST',
    sector: 'SECTOR 01',
    description: 'The steep climb reaches a crest where visibility and load change. A stable platform and precise placement are essential.',
    x: 265, y: 130
  },
  {
    id: '04',
    name: 'Les Combes',
    type: 'CHICANE',
    sector: 'SECTOR 02',
    description: 'A sequence of direction changes after a high-speed approach. The challenge is to position the car for the next part of the lap.',
    x: 470, y: 170
  },
  {
    id: '05',
    name: 'Bruxelles',
    type: 'LONG CORNER',
    sector: 'SECTOR 02',
    description: 'A long corner that asks the driver to manage speed and front-tyre load while preparing for the next acceleration phase.',
    x: 680, y: 260
  },
  {
    id: '06',
    name: 'Pouhon',
    type: 'FAST DOUBLE LEFT',
    sector: 'SECTOR 02',
    description: 'A fast, flowing double-left sequence. Aerodynamic balance and sustained lateral grip are central to carrying speed.',
    x: 625, y: 110
  },
  {
    id: '07',
    name: 'Fagnes',
    type: 'CHICANE',
    sector: 'SECTOR 03',
    description: 'A technical change of direction where braking, kerb placement and traction influence the run towards the next section.',
    x: 735, y: 365
  },
  {
    id: '08',
    name: 'Blanchimont',
    type: 'FAST LEFT',
    sector: 'SECTOR 03',
    description: 'A high-speed left-hand corner. The driver aims for a stable car and a clean approach to the final chicane.',
    x: 580, y: 410
  },
  {
    id: '09',
    name: 'Bus Stop',
    type: 'FINAL CHICANE',
    sector: 'SECTOR 03',
    description: 'The final sequence before the main straight. A tidy exit is important because it leads directly into the next lap.',
    x: 330, y: 400
  }
];

const speed = [90, 105, 130, 165, 205, 245, 270, 285, 292, 275, 230, 185, 145, 120, 155, 190, 220, 245, 265, 250, 215, 180, 145, 110];
const throttle = [15, 25, 45, 70, 95, 100, 100, 100, 100, 85, 55, 20, 5, 10, 45, 80, 100, 100, 100, 80, 55, 30, 15, 10];
const brake = [80, 65, 25, 5, 0, 0, 0, 0, 0, 5, 25, 75, 95, 80, 35, 5, 0, 0, 0, 10, 30, 65, 90, 75];

function makePoints(values, max, height = 100) {
  return values.map((value, index) => {
    const x = (index / (values.length - 1)) * 800;
    const y = height - (value / max) * height;
    return `${x},${y}`;
  }).join(' ');
}

export default function CircuitLab() {
  const [active, setActive] = useState(1);
  const [lineMode, setLineMode] = useState('balanced');
  const [progress, setProgress] = useState(34);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState('track');

  const selected = corners[active];

  useEffect(() => {
    if (!playing) return;

    const timer = window.setInterval(() => {
      setProgress(value => value >= 100 ? 0 : value + 0.6);
    }, 45);

    return () => window.clearInterval(timer);
  }, [playing]);

  const telemetry = useMemo(() => ({
    speed: makePoints(speed, 320),
    throttle: makePoints(throttle, 100),
    brake: makePoints(brake, 100)
  }), []);

  const markerX = 155 + (progress / 100) * 560;
  const markerY = 350 - Math.sin(progress / 100 * Math.PI * 2) * 180;

  return (
    <section className="circuit-lab section-pad" id="circuit-lab">
      <div className="section-head circuit-section-head">
        <div className="section-label">
          <span>03</span>
          <span>THE CIRCUIT LABORATORY</span>
        </div>
        <p className="section-aside">
          Read a circuit as an engineering problem.
          Explore its corners, lines and changing demands.
        </p>
      </div>

      <div className="circuit-intro">
        <div>
          <span className="circuit-eyebrow">CIRCUIT STUDY / BELGIUM</span>
          <h2>SPA-<br /><em>FRANCORCHAMPS.</em></h2>
        </div>
        <p>
          A schematic exploration of one of motorsport's most
          recognisable circuits. Select a corner, compare driving
          lines and inspect an illustrative lap.
        </p>
      </div>

      <div className="circuit-console">
        <div className="circuit-console-top">
          <div>
            <span className="console-overline">LIVE CIRCUIT MODEL</span>
            <strong>SPA / 01</strong>
          </div>
          <span className="console-status">
            <i /> INTERACTIVE STUDY
          </span>
        </div>

        <div className="circuit-toolbar">
          <div className="circuit-view-tabs">
            {['track', 'elevation', 'telemetry'].map(item => (
              <button
                key={item}
                className={view === item ? 'active' : ''}
                onClick={() => setView(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          <span className="circuit-figure">FIG. 03 / SPA-FRANCORCHAMPS</span>
        </div>

        {view === 'track' && (
          <div className="circuit-map-layout">
            <div className="circuit-map-stage">
              <div className="map-grid" />
              <div className="map-coordinate map-coordinate-a">50°26′ N</div>
              <div className="map-coordinate map-coordinate-b">BELGIUM / ARDENNES</div>

              <svg
                className="circuit-svg"
                viewBox="0 0 900 520"
                role="img"
                aria-label="Interactive schematic circuit map. Select a numbered corner."
              >
                <defs>
                  <filter id="trackGlow">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  className="track-shadow"
                  d="M155 350 C105 320 120 245 190 220 C245 200 275 180 265 130 C255 85 300 55 355 75 C420 95 425 155 470 170 C520 190 585 150 625 110 C670 70 730 95 745 145 C760 205 710 230 680 260 C650 290 675 345 735 365 C790 390 785 440 730 455 C670 470 625 425 580 410 C530 395 490 425 445 445 C395 465 345 440 330 400 C310 350 260 370 220 390 C190 405 165 390 155 350 Z"
                />

                <path
                  className="track-base"
                  d="M155 350 C105 320 120 245 190 220 C245 200 275 180 265 130 C255 85 300 55 355 75 C420 95 425 155 470 170 C520 190 585 150 625 110 C670 70 730 95 745 145 C760 205 710 230 680 260 C650 290 675 345 735 365 C790 390 785 440 730 455 C670 470 625 425 580 410 C530 395 490 425 445 445 C395 465 345 440 330 400 C310 350 260 370 220 390 C190 405 165 390 155 350 Z"
                />

                <path
                  className={`racing-line racing-line-${lineMode}`}
                  d="M155 350 C105 320 120 245 190 220 C245 200 275 180 265 130 C255 85 300 55 355 75 C420 95 425 155 470 170 C520 190 585 150 625 110 C670 70 730 95 745 145 C760 205 710 230 680 260 C650 290 675 345 735 365 C790 390 785 440 730 455 C670 470 625 425 580 410 C530 395 490 425 445 445 C395 465 345 440 330 400 C310 350 260 370 220 390 C190 405 165 390 155 350 Z"
                  filter="url(#trackGlow)"
                />

                <path
                  className="track-centre"
                  d="M155 350 C105 320 120 245 190 220 C245 200 275 180 265 130 C255 85 300 55 355 75 C420 95 425 155 470 170 C520 190 585 150 625 110 C670 70 730 95 745 145 C760 205 710 230 680 260 C650 290 675 345 735 365 C790 390 785 440 730 455 C670 470 625 425 580 410 C530 395 490 425 445 445 C395 465 345 440 330 400 C310 350 260 370 220 390 C190 405 165 390 155 350 Z"
                />

                <g className="track-labels">
                  <text x="90" y="305">LA SOURCE</text>
                  <text x="115" y="190">EAU ROUGE</text>
                  <text x="275" y="48">RAIDILLON</text>
                  <text x="455" y="220">LES COMBES</text>
                  <text x="690" y="235">BRUXELLES</text>
                  <text x="630" y="65">POUHON</text>
                  <text x="760" y="330">FAGNES</text>
                  <text x="565" y="465">BLANCHIMONT</text>
                  <text x="275" y="455">BUS STOP</text>
                </g>

                {corners.map((corner, index) => (
                  <g
                    key={corner.id}
                    className={`corner-marker ${active === index ? 'selected' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${corner.name}`}
                    onClick={() => setActive(index)}
                    onKeyDown={event => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setActive(index);
                      }
                    }}
                  >
                    <circle cx={corner.x} cy={corner.y} r="17" className="marker-ring" />
                    <circle cx={corner.x} cy={corner.y} r="11" className="marker-core" />
                    <text x={corner.x} y={corner.y + 3.5}>{corner.id}</text>
                  </g>
                ))}

                <g className="lap-marker" transform={`translate(${markerX} ${markerY})`}>
                  <circle r="12" />
                  <circle r="4" />
                </g>
              </svg>

              <div className="map-legend">
                <span><i className="legend-track" /> CIRCUIT</span>
                <span><i className="legend-line" /> DRIVING LINE</span>
                <span><i className="legend-marker" /> SELECTED CORNER</span>
              </div>
            </div>

            <aside className="corner-inspector">
              <div className="inspector-top">
                <span>SELECTED LOCATION</span>
                <span>{selected.id} / 09</span>
              </div>
              <div className="inspector-number">{selected.id}</div>
              <span className="inspector-sector">{selected.sector} / {selected.type}</span>
              <h3>{selected.name}<i>.</i></h3>
              <p>{selected.description}</p>
              <div className="inspector-bottom">
                <span>TRACK INTELLIGENCE</span>
                <span>SPA / BE</span>
              </div>
              <div className="corner-selector">
                {corners.map((corner, index) => (
                  <button
                    key={corner.id}
                    onClick={() => setActive(index)}
                    className={active === index ? 'active' : ''}
                    aria-label={`Select ${corner.name}`}
                  >
                    {corner.id}
                  </button>
                ))}
              </div>
            </aside>
          </div>
        )}

        {view === 'elevation' && (
          <div className="elevation-panel">
            <div className="panel-heading">
              <span>TOPOGRAPHY / CONCEPTUAL PROFILE</span>
              <span>NOT TO SCALE</span>
            </div>
            <svg viewBox="0 0 900 330" role="img" aria-label="Illustrative elevation profile showing an uphill and downhill circuit sequence">
              <defs>
                <linearGradient id="elevationFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#d52f24" stopOpacity=".28" />
                  <stop offset="100%" stopColor="#d52f24" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="elevation-area" d="M0 270 C90 260 120 235 190 220 S300 55 390 80 S510 170 590 135 S700 180 780 220 S850 250 900 245 L900 330 L0 330 Z" />
              <path className="elevation-line" d="M0 270 C90 260 120 235 190 220 S300 55 390 80 S510 170 590 135 S700 180 780 220 S850 250 900 245" />
              <path className="elevation-guide" d="M0 270 H900 M0 190 H900 M0 110 H900" />
              <text x="185" y="195">EAU ROUGE</text>
              <text x="335" y="48">RAIDILLON</text>
              <text x="650" y="160">DESCENT</text>
              <text x="0" y="310">START</text>
              <text x="820" y="310">SECTOR 03</text>
            </svg>
            <p className="elevation-note">
              The profile is an educational illustration of the circuit's
              changing terrain, not surveyed elevation data.
            </p>
          </div>
        )}

        {view === 'telemetry' && (
          <div className="telemetry-panel">
            <div className="panel-heading">
              <span>ILLUSTRATIVE LAP TELEMETRY</span>
              <span>SIMULATED / NOT REAL DRIVER DATA</span>
            </div>
            <div className="telemetry-legend">
              <span><i className="speed-key" /> SPEED / KM/H</span>
              <span><i className="throttle-key" /> THROTTLE / %</span>
              <span><i className="brake-key" /> BRAKE / %</span>
            </div>
            <div className="telemetry-chart">
              <div className="chart-labels">
                <span>300</span><span>200</span><span>100</span><span>0</span>
              </div>
              <svg viewBox="0 0 800 120" preserveAspectRatio="none" role="img" aria-label="Illustrative speed, throttle and brake telemetry traces">
                <path className="chart-gridline" d="M0 10 H800 M0 40 H800 M0 70 H800 M0 100 H800" />
                <polyline className="chart-speed" points={telemetry.speed} />
                <polyline className="chart-throttle" points={telemetry.throttle} />
                <polyline className="chart-brake" points={telemetry.brake} />
                <line x1={progress * 8} y1="0" x2={progress * 8} y2="110" className="chart-cursor" />
              </svg>
            </div>
            <div className="chart-axis"><span>START / FINISH</span><span>ILLUSTRATIVE LAP DISTANCE →</span><span>END</span></div>
            <p className="elevation-note">
              Values are invented for interaction and learning. They do not
              represent an actual Formula 1 lap or driver.
            </p>
          </div>
        )}

        <div className="circuit-playback">
          <div className="playback-title">
            <span>LAP EXPLORER</span>
            <strong>{String(Math.round(progress)).padStart(2, '0')}<small>%</small></strong>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={event => setProgress(Number(event.target.value))}
            aria-label="Explore illustrative lap progress"
          />
          <button
            className="play-button"
            onClick={() => setPlaying(value => !value)}
          >
            {playing ? 'Ⅱ PAUSE' : '▶ PLAY LAP'}
          </button>
        </div>

        <div className="racing-line-control">
          <div>
            <span className="console-overline">DRIVING LINE STUDY</span>
            <strong>Compare the approach.</strong>
          </div>
          <div className="line-options">
            {[
              ['balanced', 'REFERENCE'],
              ['early', 'EARLY APEX'],
              ['late', 'LATE APEX']
            ].map(([id, label]) => (
              <button
                key={id}
                className={lineMode === id ? 'active' : ''}
                onClick={() => setLineMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="circuit-footnote">
        <span>FORMULA / CIRCUIT INTELLIGENCE</span>
        <span>SCHEMATIC MODEL · NOT TO SCALE · EDUCATIONAL USE</span>
      </div>
    </section>
  );
              }
                  
