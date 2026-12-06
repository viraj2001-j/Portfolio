'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import Cursor from '@/motion/Cursor';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import { scrollToTarget, startSmoothScroll } from '@/motion/scroll';

/** Smooth scrolling, the progress bar, the cursor, and in-page anchor links. */
export default function Shell({ children }: { children: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  });

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
    const stop = startSmoothScroll();

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = (event.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : document.body;
      if (!target) return;
      event.preventDefault();
      scrollToTarget(id ? target : 0, { offset: id ? -8 : 0 });
      window.history.replaceState(null, '', id ? `#${id}` : window.location.pathname + window.location.search);
      if (id) target.focus?.({ preventScroll: true });
    };
    document.addEventListener('click', onClick);

    // Measure after fonts load and keep initial load at the Hero section.
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      scrollToTarget(0, { immediate: true });
    });
    return () => {
      cancelled = true;
      document.removeEventListener('click', onClick);
      stop();
    };
  }, []);

  return (
    <>
      {children}
      <div ref={bar} className="progress" aria-hidden="true" />
      <Cursor />
    </>
  );
}
