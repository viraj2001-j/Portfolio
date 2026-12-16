// One shared smooth-scroll instance (Lenis), driven by the GSAP ticker.
import Lenis from 'lenis';
import { gsap, ScrollTrigger, MOTION } from './gsap';

let lenis = null;
let locks = 0;

export function startSmoothScroll() {
  const media = gsap.matchMedia();
  media.add(MOTION, () => {
    lenis = new Lenis({ lerp: 0.11, anchors: false, allowNestedScroll: true, prevent: node => Boolean(node.closest?.('[data-lenis-prevent]')) });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = time => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (locks) lenis.stop();
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
    };
  });
  return () => media.revert();
}

export function scrollToTarget(target, { immediate = false, offset = 0 } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset, force: true, duration: 1.4 });
    return;
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: 'auto' });
}

/** Stop the page scrolling behind a menu or dialog. Returns the release function. */
export function lockScroll() {
  locks += 1;
  lenis?.stop();
  document.documentElement.classList.add('is-locked');
  return () => {
    locks -= 1;
    if (locks === 0) {
      lenis?.start();
      document.documentElement.classList.remove('is-locked');
    }
  };
}
