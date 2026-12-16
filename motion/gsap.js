import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });
// Mobile browsers resize the viewport while scrolling; don't recalculate for that.
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION = '(prefers-reduced-motion: no-preference)';
// Keep the pinned portfolio reel active at standard browser zoom on common
// laptop widths. Viewport height varies with browser chrome and must not switch layouts.
export const DESKTOP_MOTION = '(min-width: 760px) and (prefers-reduced-motion: no-preference)';
export const FINE_MOTION = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export { gsap, ScrollTrigger, SplitText, useGSAP };
