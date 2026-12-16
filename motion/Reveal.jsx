'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION } from './gsap';

/** Staggered entrance. With `items` it animates matching descendants, otherwise itself. */
export default function Reveal({ as: Tag = 'div', items = '', from = 'up', delay = 0, stagger = 0.09, children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const targets = items ? gsap.utils.toArray(items, ref.current) : [ref.current];
        if (!targets.length) return;
        const start = {
          up: { y: 48, autoAlpha: 0 },
          left: { x: -56, autoAlpha: 0 },
          right: { x: 56, autoAlpha: 0 },
          deal: { y: 90, rotateX: -18, transformPerspective: 900, autoAlpha: 0 },
        }[from];
        gsap.set(targets, start);
        // batch() staggers whatever enters together, so long grids still feel quick.
        ScrollTrigger.batch(targets, {
          start: 'top 92%',
          once: true,
          onEnter: batch =>
            gsap.to(batch, { x: 0, y: 0, rotateX: 0, autoAlpha: 1, delay, stagger, duration: 1, overwrite: true, clearProps: 'transform' }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
