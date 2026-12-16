'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION } from '@/motion/gsap';
import SplitHeading from '@/motion/SplitHeading';
import { education } from '@/data/content';

/** A big year on the left changes as each stage of the story scrolls past. */
export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const years = [...education].reverse(); // oldest first, in reading order

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const digits = gsap.utils.toArray<HTMLElement>('.jr-year span');
        gsap.set(digits, { yPercent: 100 });
        gsap.set(digits[0], { yPercent: 0 });
        let shown = 0;
        gsap.fromTo('.jr-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.jr-steps', start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>('.jr-step').forEach((step, i) => {
          ScrollTrigger.create({ trigger: step, start: 'top 60%', onToggle: self => step.classList.toggle('is-on', self.progress > 0 || self.isActive), onLeaveBack: () => step.classList.remove('is-on') });
          ScrollTrigger.create({
            trigger: step,
            start: 'top 55%',
            end: 'bottom 55%',
            onToggle: self => {
              if (!self.isActive || i === shown) return;
              gsap.to(digits[shown], { yPercent: i > shown ? -100 : 100, duration: 0.7, ease: 'power3.inOut' });
              gsap.fromTo(digits[i], { yPercent: i > shown ? 100 : -100 }, { yPercent: 0, duration: 0.7, ease: 'power3.inOut' });
              shown = i;
            },
          });
          gsap.from(step, { autoAlpha: 0, y: 40, duration: 0.9, scrollTrigger: { trigger: step, start: 'top 88%', once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="education" className="journey tone-paper" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head"><SplitHeading className="display display--md">Where I&apos;ve studied</SplitHeading></div>
        <div className="jr-grid">
          <div className="jr-sticky" aria-hidden="true">
            <div className="jr-year">
              {years.map(item => <span key={item.year}>{item.year}</span>)}
            </div>
          </div>
          <ol className="jr-steps">
            <li className="jr-line" aria-hidden="true"><i /></li>
            {years.map(item => (
              <li key={item.year} className="jr-step">
                <p className="jr-when">{item.year}</p>
                <h3>{item.title}</h3>
                <p className="jr-place">{item.place}</p>
                <p>{item.detail}</p>
                {item.results.length > 0 && (
                  <ul className="tags">{item.results.map(r => <li key={r}>{r}</li>)}</ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
