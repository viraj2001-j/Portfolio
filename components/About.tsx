'use client';
import { useRef } from 'react';
import { gsap, useGSAP, MOTION } from '@/motion/gsap';
import MaskImage from '@/motion/MaskImage';
import { about } from '@/data/content';

/** The introduction is set large; each word lights up as it passes the middle of the screen. */
export default function About() {
  const root = useRef<HTMLElement>(null);
  const words = about.split(' ');

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        gsap.fromTo('.about-text span', { opacity: 0.14 }, { opacity: 1, stagger: 0.5, ease: 'none', scrollTrigger: { trigger: '.about-text', start: 'top 78%', end: 'bottom 52%', scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="about tone-paper" tabIndex={-1}>
      <div className="wrap about-grid">
        <p className="about-text">
          {words.map((word, i) => (
            <span key={i}>{word}{' '}</span>
          ))}
        </p>
        <div className="about-photo">
          <MaskImage
            src="/media/portrait/viraj-alt.webp"
            small="/media/portrait/viraj-alt-640.webp"
            alt="Viraj in a dark suit and tie, full-length studio portrait"
            cycle={[
              { src: '/media/portrait/viraj-alt.webp', small: '/media/portrait/viraj-alt-640.webp', alt: 'Viraj in a dark suit and tie, full-length studio portrait' },
              { src: '/media/portrait/viraj-casual.webp', small: '/media/portrait/viraj-casual-640.webp', alt: 'Viraj in a white shirt and black trousers, full-length studio portrait' },
            ]}
            ratio="4 / 5"
            parallax={4}
            objectPosition="50% 0%"
            sizes="(max-width: 900px) 84vw, 28vw"
          />
          <p className="about-caption">Kurunegala, Sri Lanka</p>
        </div>
      </div>
    </section>
  );
}
