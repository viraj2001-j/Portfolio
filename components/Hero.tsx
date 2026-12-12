'use client';
import { useRef } from 'react';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { gsap, useGSAP, DESKTOP_MOTION, MOTION } from '@/motion/gsap';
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

      media.add(DESKTOP_MOTION, () => {
        // Smaller on short, wide screens so the name stays clear of the face.
        const size = () => Math.min(2.15, (window.innerHeight / window.innerWidth) * 3.44);
        const gutter = () => parseFloat(getComputedStyle(root.current as Element).getPropertyValue('--gutter')) || 40;
        // Distance from the top of the hero to the bottom of the name, ignoring transforms.
        const layoutBottom = () => {
          let y = name.offsetHeight;
          for (let el: HTMLElement | null = name; el && el !== root.current; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
          return y;
        };
        gsap.set(name, { transformOrigin: '0% 100%' });
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=150%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
        });
        tl.fromTo(name, { scale: size, x: () => window.innerWidth / 2 - gutter() - (name.offsetWidth * size()) / 2, y: () => window.innerHeight * 0.92 - layoutBottom() }, { scale: 1, x: 0, y: 0, duration: 1 }, 0)
          .fromTo(photo, { clipPath: ARCH_FROM, x: () => -window.innerWidth * 0.25 }, { clipPath: ARCH_TO, x: 0, duration: 1 }, 0)
          .fromTo(image, { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
          .fromTo(extras, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.08 }, 0.62)
          .fromTo(q('.hero-cue'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2 }, 0);
        // A short entrance before the visitor scrolls.
        gsap.from([photo, name], { autoAlpha: 0, duration: 1.1, stagger: 0.12, delay: 0.1, ease: 'power2.out' });
      });

      // Phones and short screens: no pin, just a gentle reveal.
      media.add(`(max-width: 899.98px) and ${MOTION}`, () => {
        gsap.from(q('.hero-name, .hero-extra'), { yPercent: 40, autoAlpha: 0, stagger: 0.09, duration: 1, delay: 0.1 });
        gsap.fromTo(photo, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', delay: 0.2, clearProps: 'clipPath' });
        gsap.from(image, { scale: 1.3, duration: 1.8, delay: 0.2 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero tone-ink" tabIndex={-1}>
      <div className="hero-photo">
        <img src="/media/portrait/viraj.webp" srcSet="/media/portrait/viraj-640.webp 640w, /media/portrait/viraj.webp 960w" sizes="(max-width: 900px) 80vw, 50vw" alt="Viraj in a black button-up shirt, studio portrait" width="960" height="1280" fetchPriority="high" />
      </div>
      <div className="hero-copy">
        <p className="hero-status hero-extra"><span aria-hidden="true" />Available for freelance work</p>
        <h1 className="hero-name">
          Viraj
          <span className="sr-only"> Weerathunga, software engineering student</span>
        </h1>
        <p className="hero-lead hero-extra">
          Software engineering student at ICBT Campus in Kurunegala. I build full-stack web apps and Android apps, and I learn by shipping them. I also teach maths.
        </p>
        <div className="hero-actions hero-extra">
          <a className="btn" href="#projects"><span className="btn-label">See my work</span><ArrowRight size={18} aria-hidden="true" /></a>
          <a className="btn btn--line" href={person.resume} download><ArrowDownToLine size={18} aria-hidden="true" /><span className="btn-label">Download CV</span></a>
        </div>
      </div>
      <a className="hero-cue" href="#about" aria-label="Scroll to About"><span /></a>
    </section>
  );
}
