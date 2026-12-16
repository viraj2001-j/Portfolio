'use client';
import { useEffect, useRef } from 'react';
import { gsap, FINE_MOTION } from './gsap';

/** A follower that grows over links, and shows a word over elements with data-cursor="…". */
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(FINE_MOTION, () => {
      const node = ref.current;
      const text = node.firstElementChild;
      const x = gsap.quickTo(node, 'x', { duration: 0.45, ease: 'power3.out' });
      const y = gsap.quickTo(node, 'y', { duration: 0.45, ease: 'power3.out' });
      // Delegated listeners, so elements added later work too.
      const move = event => {
        x(event.clientX);
        y(event.clientY);
        node.classList.add('is-on');
      };
      const over = event => {
        const labelled = event.target.closest?.('[data-cursor]');
        const control = event.target.closest?.('a, button, select, input, textarea, label');
        text.textContent = labelled?.dataset.cursor ?? '';
        node.classList.toggle('has-label', Boolean(labelled));
        node.classList.toggle('is-link', !labelled && Boolean(control));
      };
      const leave = () => node.classList.remove('is-on');
      window.addEventListener('pointermove', move);
      document.addEventListener('pointerover', over);
      document.documentElement.addEventListener('pointerleave', leave);
      return () => {
        node.classList.remove('is-on');
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerover', over);
        document.documentElement.removeEventListener('pointerleave', leave);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span />
    </div>
  );
}
