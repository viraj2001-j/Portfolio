'use client';
import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { gsap, useGSAP, MOTION } from '@/motion/gsap';
import Magnetic from '@/motion/Magnetic';
import { nav, person } from '@/data/content';

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  // The big name rises into place as the end of the page arrives.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        gsap.fromTo('.footer-mark span', { yPercent: 60 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer-mark', start: 'top bottom', end: 'bottom bottom', scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="footer tone-ink">
      <div className="wrap footer-row">
        <p className="footer-name">{person.name}<span>Software engineering student, Sri Lanka</span></p>
        <nav aria-label="Footer">
          {nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <Magnetic><a className="footer-top" href="#top" aria-label="Back to top"><ArrowUp size={22} aria-hidden="true" /></a></Magnetic>
      </div>
      <div className="footer-mark" aria-hidden="true"><span>Viraj</span></div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {person.name}. Designed and built in Sri Lanka.</p>
      </div>
    </footer>
  );
}
