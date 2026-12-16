'use client';
import { useRef } from 'react';
import { gsap, useGSAP, FINE_MOTION } from './gsap';

/** 3D tilt that follows the pointer, with a moving highlight (see .tilt in CSS). */
export default function Tilt({ as: Tag = 'div', max = 7, className = '', children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(FINE_MOTION, () => {
        const outer = ref.current;
        const inner = outer.firstElementChild;
        gsap.set(inner, { transformPerspective: 1000 });
        const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        const move = event => {
          const box = outer.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          rx((0.5 - y) * max);
          ry((x - 0.5) * max);
          outer.style.setProperty('--mx', `${x * 100}%`);
          outer.style.setProperty('--my', `${y * 100}%`);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        outer.addEventListener('pointermove', move);
        outer.addEventListener('pointerleave', leave);
        return () => {
          outer.removeEventListener('pointermove', move);
          outer.removeEventListener('pointerleave', leave);
        };
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`tilt ${className}`} {...rest}>
      <div className="tilt-inner">{children}</div>
    </Tag>
  );
}
