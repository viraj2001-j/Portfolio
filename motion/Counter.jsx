'use client';
import { useRef } from 'react';
import { gsap, useGSAP, MOTION } from './gsap';

/** Counts up once when scrolled into view. The real value is in the markup from the start. */
export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const node = ref.current.querySelector('[data-number]');
        const state = { n: 0 };
        gsap.to(state, {
          n: value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
          onStart: () => (node.textContent = '0'),
          onUpdate: () => (node.textContent = String(Math.round(state.n))),
        });
        return () => (node.textContent = String(value));
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className="counter">
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span aria-hidden="true">
        <span data-number>{value}</span>
        <span className="counter-suffix">{suffix}</span>
      </span>
    </span>
  );
}
