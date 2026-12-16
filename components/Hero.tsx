'use client';
import { useRef } from 'react';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { gsap, SplitText, useGSAP, DESKTOP_MOTION, FINE_MOTION, MOTION } from '@/motion/gsap';
import Magnetic from '@/motion/Magnetic';
import { person } from '@/data/content';

const ARCH_FROM = 'inset(9% 22% 9% 22% round 14vw 14vw 0px 0px)';
const ARCH_TO = 'inset(0% 0% 0% 0% round 0vw 0vw 0px 0px)';

/** The portrait starts as a doorway behind a huge name, and opens into the page as you scroll. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const name = q('.hero-name')[0] as HTMLElement;
      const photo = q('.hero-photo')[0] as HTMLElement;
      const image = q('.hero-photo img')[0];
      const extras = q('.hero-extra');
      const media = gsap.matchMedia();
      // After the loader on a first visit, otherwise straight away.
      const wait = document.documentElement.dataset.intro === '1' ? 2.9 : 0.15;
      const letters = () => {
        const split = SplitText.create(q('.hero-word')[0], { type: 'chars', aria: 'none' });
        gsap.from(split.chars, { yPercent: 115, rotate: 7, autoAlpha: 0, duration: 1.2, stagger: 0.07, delay: wait, ease: 'power4.out' });
        return split;
      };

      media.add(DESKTOP_MOTION, () => {
        const S = 2.15;
        const gutter = () => parseFloat(getComputedStyle(root.current as Element).getPropertyValue('--gutter')) || 40;
        gsap.set(name, { transformOrigin: '0% 100%' });
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=150%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
        });
        tl.fromTo(name, { scale: S, x: () => window.innerWidth / 2 - gutter() - (name.offsetWidth * S) / 2 }, { scale: 1, x: 0, duration: 1 }, 0)
          .fromTo(photo, { clipPath: ARCH_FROM, x: () => -window.innerWidth * 0.25 }, { clipPath: ARCH_TO, x: 0, duration: 1 }, 0)
          .fromTo(image, { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
          .fromTo(extras, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.06 }, 0.55)
          .fromTo(q('.hero-cue'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2 }, 0);
        // Entrance before the visitor scrolls: the doorway fades up, the letters of the name rise one by one.
        const split = letters();
        gsap.from(photo, { autoAlpha: 0, duration: 1.2, delay: wait, ease: 'power2.out' });
        return () => split.revert();
      });

      // The portrait drifts a little against the pointer.
      media.add(`(min-width: 900px) and ${FINE_MOTION}`, () => {
        const x = gsap.quickTo(image, 'xPercent', { duration: 1.2, ease: 'power3.out' });
        const y = gsap.quickTo(image, 'yPercent', { duration: 1.2, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          x((e.clientX / window.innerWidth - 0.5) * -3);
          y((e.clientY / window.innerHeight - 0.5) * -3);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
      });

      // Phones and short screens: no pin, just a gentle reveal.
      media.add(`(max-width: 899.98px) and ${MOTION}`, () => {
        const split = letters();
        gsap.from(q('.hero-extra'), { yPercent: 40, autoAlpha: 0, stagger: 0.09, duration: 1, delay: wait + 0.3 });
        gsap.fromTo(photo, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', delay: wait + 0.1, clearProps: 'clipPath' });
        gsap.from(image, { scale: 1.3, duration: 1.8, delay: wait + 0.1 });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero tone-ink" tabIndex={-1}>
      <div className="hero-photo">
        <img src="/media/portrait/viraj-close.jpeg" sizes="(max-width: 900px) 80vw, 50vw" alt="Portrait of Viraj wearing glasses and a dark shirt" width="960" height="1280" fetchPriority="high" />
      </div>
      <div className="hero-copy">
        <p className="hero-status hero-extra"><span aria-hidden="true" />Available for freelance work</p>
        <h1 className="hero-name">
          <span className="hero-word" aria-hidden="true">Viraj</span>
          <span className="sr-only">Viraj Weerathunga, software engineering student</span>
        </h1>
        <p className="hero-lead hero-extra">
          Software engineering student at ICBT Campus in Kurunegala. I build full-stack web apps and Android apps, and I learn by shipping them. I also teach maths.
        </p>
        <div className="hero-actions hero-extra">
          <Magnetic><a className="btn" href="#projects"><span className="btn-label">See my work</span><ArrowRight size={18} aria-hidden="true" /></a></Magnetic>
          <Magnetic><a className="btn btn--line" href={person.resume} download><ArrowDownToLine size={18} aria-hidden="true" /><span className="btn-label">Download CV</span></a></Magnetic>
        </div>
      </div>
      <a className="hero-cue" href="#about" aria-label="Scroll to About"><span /></a>
    </section>
  );
}
