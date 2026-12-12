'use client';
import { useRef } from 'react';
import { gsap, useGSAP, MOTION } from './gsap';

/** Clip-path reveal with a settling zoom, plus optional parallax inside the frame. */
export default function MaskImage({ src, small, alt, ratio = '16 / 10', parallax = 0, eager = false, sizes = '(max-width: 900px) 100vw, 50vw', objectPosition = '', className = '' }) {
  const ref = useRef(null);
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
      <img
        src={src}
        srcSet={small ? `${small} 640w, ${src} 853w` : undefined}
        sizes={small ? sizes : undefined}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={objectPosition ? { objectPosition, transformOrigin: '50% 12%' } : undefined}
      />
    </figure>
  );
}
