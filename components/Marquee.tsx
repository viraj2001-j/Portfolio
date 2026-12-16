'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION } from '@/motion/gsap';

type Props = { items: string[]; tone?: string; outline?: boolean; reverse?: boolean; label: string };

/**
 * Big running text. It drifts on its own, speeds up and leans into the direction you scroll,
 * and settles when you stop. With reduced motion it is a plain wrapped list.
 */
export default function Marquee({ items, tone = 'tone-ink', outline = false, reverse = false, label }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const el = track.current!;
        const dir = reverse ? 1 : -1;
        const state = { x: 0, boost: 0, sign: 1 };
        const half = () => el.scrollWidth / 2;
        const skew = gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3.out' });
        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: self => {
            const v = self.getVelocity();
            if (Math.abs(v) > 40) state.sign = v > 0 ? 1 : -1;
            state.boost = Math.min(18, Math.abs(v) / 180);
            skew(gsap.utils.clamp(-9, 9, v / -260));
          },
        });
        let visible = false;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(root.current!);
        const tick = (_t: number, delta: number) => {
          if (!visible) return;
          state.boost *= 0.94;
          state.x += dir * state.sign * (0.08 + state.boost * 0.055) * delta;
          const w = half();
          if (w > 0) state.x = gsap.utils.wrap(-w, 0, state.x);
          gsap.set(el, { x: state.x });
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          trigger.kill();
          io.disconnect();
          gsap.set(el, { clearProps: 'x,skewX' });
        };
      });
    },
    { scope: root },
  );

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );

  return (
    <div ref={root} className={`marquee ${tone}${outline ? ' marquee--outline' : ''}`} role="group" aria-label={label}>
      <div ref={track} className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
