'use client';
import { useRef } from 'react';
import { gsap, useGSAP, FINE_MOTION } from './gsap';

/** The child leans toward the pointer while it is near, and springs back when it leaves. */
export default function Magnetic({ strength = 0.3, className = '', children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(FINE_MOTION, () => {
        const wrap = ref.current;
        const item = wrap.firstElementChild;
        if (!item) return undefined;
        const x = gsap.quickTo(item, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.45)' });
        const y = gsap.quickTo(item, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.45)' });
        const move = event => {
          const box = wrap.getBoundingClientRect();
          x((event.clientX - (box.left + box.width / 2)) * strength);
          y((event.clientY - (box.top + box.height / 2)) * strength);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        wrap.addEventListener('pointermove', move);
        wrap.addEventListener('pointerleave', leave);
        return () => {
          wrap.removeEventListener('pointermove', move);
          wrap.removeEventListener('pointerleave', leave);
        };
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={`magnetic ${className}`}>
      {children}
    </span>
  );
}
