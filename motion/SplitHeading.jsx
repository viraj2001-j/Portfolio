'use client';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP, MOTION } from './gsap';

/**
 * Masked text reveal.
 *  - "lines": lines rise out of a mask
 *  - "words": words rise one after another
 *  - "chars": characters rise one after another (for the largest titles)
 * SplitText keeps an accessible label on the element and re-splits after
 * fonts load or the width changes.
 */
export default function SplitHeading({ as: Tag = 'h2', by = 'lines', immediate = false, delay = 0, drift = false, className = '', children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const split = SplitText.create(ref.current, {
          type: by === 'chars' ? 'lines,words,chars' : by === 'words' ? 'lines,words' : 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          // aria-label is not allowed on a plain paragraph, so only headings get one.
          aria: /^h\d$/.test(Tag) ? 'auto' : 'none',
          onSplit: self =>
            gsap.from(self[by], {
              yPercent: 118,
              rotate: by === 'chars' ? 6 : 0,
              duration: by === 'chars' ? 1 : 1.1,
              ease: 'power4.out',
              delay,
              stagger: by === 'chars' ? 0.028 : by === 'words' ? 0.05 : 0.11,
              scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 88%', once: true },
            }),
        });
        if (drift) {
          gsap.fromTo(ref.current, { x: '4vw' }, { x: '-4vw', ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
        }
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
