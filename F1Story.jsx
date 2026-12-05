import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './f1-story.css';

const chapters = [
  {
    year: '1950', era: 'THE FIRST WORLD CHAMPIONSHIP',
    title: 'A new kind\nof speed.',
    body: 'The first Formula One World Championship began at Silverstone in May. By the time the field reached Monza in September, a new international contest was already becoming a global institution.',
    detail: 'THE CHAMPIONSHIP BEGINS',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/1950_Italian_Grand_Prix_-_Race_start.jpg?width=1800',
    credit: 'Unknown author · Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:1950_Italian_Grand_Prix_-_Race_start.jpg'
  },
  {
    year: '1975', era: 'THE AERODYNAMIC QUESTION',
    title: 'The shape\nof the future.',
    body: 'The 1970s turned the car itself into an aerodynamic experiment. Wings, changing chassis layouts and new ideas about airflow began to redefine how speed could be generated.',
    detail: 'A NEW TECHNICAL LANGUAGE',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/1975_Italian_GP_-_Niki_Lauda_-_Ferrari_312T.jpg?width=1800',
    credit: 'Ercole Colombo · Public domain in Italy',
    source: 'https://commons.wikimedia.org/wiki/File:1975_Italian_GP_-_Niki_Lauda_-_Ferrari_312T.jpg'
  },
  {
    year: '1985', era: 'THE TURBO GENERATION',
    title: 'Power,\nunder pressure.',
    body: 'Turbocharging pushed performance into a new dimension. Teams had to balance extraordinary power with fuel limits, reliability and the challenge of making a car manageable over a full race distance.',
    detail: 'THE TURBO ERA',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Start_of_1985_Dutch_Grand_Prix.jpg?width=1800',
    credit: 'Anefo / R. C. Croes · CC BY-SA 3.0 NL',
    source: 'https://commons.wikimedia.org/wiki/File:Start_of_1985_Dutch_Grand_Prix.jpg'
  },
  {
    year: '2008', era: 'A TITLE TO THE FINAL MOMENT',
    title: 'Decided\nby a breath.',
    body: 'The 2008 championship became one of the sport’s defining finales. A season-long contest came down to the final lap in Brazil, showing how strategy, timing and tiny margins can shape history.',
    detail: 'THE 2008 WORLD CHAMPIONSHIP',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hamilton_Brazil_2008_celebrations.jpg?width=1800',
    credit: 'diogo dubiella · CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hamilton_Brazil_2008_celebrations.jpg'
  },
  {
    year: '2014', era: 'THE HYBRID ERA',
    title: 'Energy\nbecomes speed.',
    body: 'The new turbo-hybrid power units brought energy recovery, electrical deployment and efficiency into the centre of competition. Performance became a question of managing energy as well as producing it.',
    detail: 'A NEW POWER UNIT FORMULA',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes_F1_W05_Melbourne.jpg?width=1800',
    credit: 'J. H. Sohn · CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Mercedes_F1_W05_Melbourne.jpg'
  },
  {
    year: '2022—', era: 'GROUND EFFECT RETURNS',
    title: 'The floor\ntakes the lead.',
    body: 'A new rules era placed renewed emphasis on underfloor aerodynamics. The aim was to help cars follow one another more closely, while teams searched for performance through the floor, bodywork and suspension platform.',
    detail: 'THE GROUND-EFFECT GENERATION',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/2023_Red_Bull_RB19.jpg?width=1800',
    credit: 'Calreyn88 · CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2023_Red_Bull_RB19.jpg'
  }
];

export default function F1Story() {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: self => {
        const next = Math.min(chapters.length - 1, Math.floor(self.progress * chapters.length));
        setActive(current => current === next ? current : next);
      }
    });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!copyRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(copyRef.current,
      { y: 34, autoAlpha: 0, clipPath: 'inset(0 0 12% 0)' },
      { y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0 0)', duration: 0.75, ease: 'power3.out' }
    );
  }, [active]);

  const chapter = chapters[active];

  return (
    <section className="f1-story" id="history" ref={sectionRef} aria-label="A visual history of Formula One">
      <div className="f1-story-sticky">
        <div className="f1-story-images" aria-hidden="true">
          {chapters.map((item, index) => (
            <img key={item.year} src={item.image} alt=""
              className={`f1-story-image ${active === index ? 'is-active' : ''}`}
              loading={index < 2 ? 'eager' : 'lazy'} />
          ))}
        </div>
        <div className="f1-story-shade" aria-hidden="true" />
        <header className="f1-story-topline">
          <span><i /> FORMULA / THE ARCHIVE</span>
          <span>CHAPTER {String(active + 1).padStart(2, '0')} — 06</span>
        </header>
        <div className="f1-story-watermark" aria-hidden="true">{chapter.year}</div>
        <div className="f1-story-layout">
          <div className="f1-story-rail">
            <span className="f1-story-rail-label">A SPORT IN MOTION</span>
            <div className="f1-story-rail-line">
              <span style={{ transform: `scaleY(${(active + 1) / chapters.length})` }} />
            </div>
            <span className="f1-story-rail-count">{String(active + 1).padStart(2, '0')}</span>
          </div>
          <article className="f1-story-copy" ref={copyRef}>
            <p className="f1-story-era">{chapter.era}</p>
            <p className="f1-story-year">{chapter.year}</p>
            <h2>{chapter.title.split('\n').map((line, index) => (
              <React.Fragment key={line}>{index > 0 && <br />}{line}</React.Fragment>
            ))}</h2>
            <p className="f1-story-body">{chapter.body}</p>
            <div className="f1-story-detail">
              <span>{chapter.detail}</span><span>SCROLL TO CONTINUE ↓</span>
            </div>
          </article>
        </div>
        <div className="f1-story-bottom">
          <span className="f1-story-credit">
            IMAGE: {chapter.credit} · <a href={chapter.source} target="_blank" rel="noreferrer">VIEW SOURCE ↗</a>
          </span>
          <div className="f1-story-dots">
            {chapters.map((item, index) => <span key={item.year} className={active === index ? 'active' : ''} />)}
          </div>
          <span className="f1-story-edition">FORMULA / VOL. 01</span>
        </div>
      </div>
    </section>
  );
}
