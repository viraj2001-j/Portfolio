'use client';
import { useRef } from 'react';
import { gsap, useGSAP, MOTION } from '@/motion/gsap';
import SplitHeading from '@/motion/SplitHeading';
import Reveal from '@/motion/Reveal';
import { skillGroups, type Level } from '@/data/content';

const bars: Record<Level, number> = { Confident: 3, Comfortable: 2, Learning: 1 };

function Meter({ level }: { level: Level }) {
  return (
    <span className="meter" role="img" aria-label={level}>
      {[1, 2, 3].map(n => <i key={n} className={n <= bars[level] ? 'on' : ''} />)}
      <b>{level}</b>
    </span>
  );
}

export default function Toolbox() {
  const root = useRef<HTMLElement>(null);

  // Each skill's level bars fill in as its group arrives.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>('.tb-list').forEach(list => {
          gsap.from(list.querySelectorAll('.meter i'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.7, ease: 'back.out(2)', stagger: 0.025, scrollTrigger: { trigger: list, start: 'top 82%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('.tb-title').forEach(t => {
          gsap.from(t.children, { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, scrollTrigger: { trigger: t, start: 'top 85%', once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="core-skills" className="toolbox tone-ink" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <SplitHeading className="display display--md">What I build with</SplitHeading>
          <Reveal as="p" className="lead">
            Rated honestly. Confident means I reach for it first; learning means I&apos;m still building the habit.
          </Reveal>
        </div>
        {skillGroups.map(group => (
          <div key={group.title} className="tb-group">
            <div className="tb-title">
              <h3>{group.title}</h3>
              <p>{group.blurb}</p>
            </div>
            <Reveal as="ul" items=":scope > li" className="tb-list" stagger={0.06}>
              {group.skills.map(skill => (
                <li key={skill.name}>
                  <span className="tb-name">{skill.name}</span>
                  <span className="tb-note">{skill.note}</span>
                  <Meter level={skill.level} />
                </li>
              ))}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
