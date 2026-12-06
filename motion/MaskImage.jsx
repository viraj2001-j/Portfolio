'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, MOTION } from './gsap';

/** Clip-path reveal with a settling zoom, plus optional parallax inside the frame. */
export default function MaskImage({ src, small, alt, cycle, ratio = '16 / 10', parallax = 0, eager = false, sizes = '(max-width: 900px) 100vw, 50vw', objectPosition, className = '' }) {
  const ref = useRef(null);
  const slides = cycle?.length ? cycle : [{ src, small, alt }];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive(i => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [slides.length]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const pictures = ref.current.querySelectorAll('img');
        const trigger = ref.current;
        gsap
          .timeline({ scrollTrigger: { trigger, start: 'top 85%', once: true } })
          .fromTo(trigger, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power4.inOut', clearProps: 'clipPath' })
          .fromTo(pictures, { scale: 1.35 }, { scale: parallax ? 1.16 : 1, duration: 1.6 }, 0.15);
        if (parallax) {
          gsap.fromTo(pictures, { yPercent: -parallax }, { yPercent: parallax, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true } });
        }
      });
    },
    { scope: ref },
  );

  return (
    <figure ref={ref} className={`mask-image ${className}`} style={{ aspectRatio: ratio, position: 'relative' }}>
      {slides.map((item, i) => (
        <img
          key={item.src}
          src={item.src}
          srcSet={item.small ? `${item.small} 640w, ${item.src} 682w` : undefined}
          sizes={item.small ? sizes : undefined}
          alt={item.alt}
          aria-hidden={i !== active}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={{
            ...(i > 0 ? { position: 'absolute', inset: 0 } : null),
            ...(objectPosition ? { objectPosition, transformOrigin: '50% 12%' } : null),
            opacity: i === active ? 1 : 0,
            transition: 'opacity 0.9s ease',
          }}
        />
      ))}
    </figure>
  );
}
