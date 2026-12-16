'use client';
import { useRef } from 'react';
import { gsap, useGSAP, MOTION } from './gsap';

/** Clip-path reveal with a settling zoom, plus optional parallax inside the frame. */
export default function MaskImage({ src, small, alt, ratio = '16 / 10', parallax = 0, eager = false, sizes = '(max-width: 900px) 100vw, 50vw', className = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const picture = ref.current.querySelector('img');
        const trigger = ref.current;
        gsap
          .timeline({ scrollTrigger: { trigger, start: 'top 85%', once: true } })
          .fromTo(trigger, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power4.inOut', clearProps: 'clipPath' })
          .fromTo(picture, { scale: 1.35 }, { scale: parallax ? 1.16 : 1, duration: 1.6 }, 0.15);
        if (parallax) {
          gsap.fromTo(picture, { yPercent: -parallax }, { yPercent: parallax, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true } });
        }
      });
    },
    { scope: ref },
  );

  return (
    <figure ref={ref} className={`mask-image ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={src}
        srcSet={small ? `${small} 800w, ${src} 1600w` : undefined}
        sizes={small ? sizes : undefined}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </figure>
  );
}
