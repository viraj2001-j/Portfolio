'use client';
import { useRef } from 'react';
import { gsap, useGSAP, MOTION } from '@/motion/gsap';
import { lockScroll } from '@/motion/scroll';

/** First visit of a session: a short count-up, then the screen lifts away. Hidden by CSS unless the head script flagged it. */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const done = () => {
        delete html.dataset.intro;
        try {
          sessionStorage.setItem('intro', '1');
        } catch {
          /* private mode: it will simply play again next visit */
        }
      };
      let alreadyPlayed = false;
      try {
        alreadyPlayed = Boolean(sessionStorage.getItem('intro'));
      } catch {
        // Play the intro if session storage is unavailable.
      }
      if (alreadyPlayed) return undefined;
      html.dataset.intro = '1';
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const release = lockScroll();
        const number = root.current!.querySelector('[data-count]')!;
        const state = { n: 0 };
        gsap
          .timeline({ onComplete: () => { done(); release(); } })
          .from('.loader-name span', { yPercent: 110, duration: 0.9, stagger: 0.05, ease: 'power4.out' })
          .to(state, { n: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => (number.textContent = String(Math.round(state.n))) }, 0.2)
          .to('.loader-bar', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.2)
          .to('.loader-inner', { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' }, '+=0.15')
          .to(root.current, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' }, '-=0.15');
        return () => release();
      });
      media.add('(prefers-reduced-motion: reduce)', done);
      return undefined;
    },
    { scope: root },
  );

  return (
    <div ref={root} className="loader tone-ink" aria-hidden="true">
      <div className="loader-inner">
        <p className="loader-name">
          {'Viraj Weerathunga'.split('').map((c, i) => (
            <span key={i}>{c === ' ' ? ' ' : c}</span>
          ))}
        </p>
        <p className="loader-count"><b data-count>0</b><i>%</i></p>
      </div>
      <span className="loader-bar" />
    </div>
  );
}
