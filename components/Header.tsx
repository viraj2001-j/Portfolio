'use client';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, person } from '@/data/content';
import { lockScroll } from '@/motion/scroll';
import { ScrollTrigger } from '@/motion/gsap';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Tuck the bar away while scrolling down, bring it back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link for the section in view.
  useEffect(() => {
    const sections = nav.map(item => document.getElementById(item.href.slice(1))).filter(Boolean) as HTMLElement[];
    const update = () => {
      const probe = window.innerHeight * 0.4;
      const current = sections.find(s => s.getBoundingClientRect().top <= probe && s.getBoundingClientRect().bottom > probe);
      setActive(current ? `#${current.id}` : '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const release = lockScroll();
    const button = toggle.current;
    const outside = document.querySelectorAll<HTMLElement>('main, footer');
    outside.forEach(node => (node.inert = true));
    const timer = setTimeout(() => menu.current?.querySelector('a')?.focus(), 80);
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 861px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      clearTimeout(timer);
      release();
      outside.forEach(node => (node.inert = false));
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      button?.focus({ preventScroll: true });
      ScrollTrigger.update();
    };
  }, [open]);

  return (
    <header className={`header${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <div className="header-bar">
        <a href="#top" className="header-logo" onClick={() => setOpen(false)} aria-label="Viraj Weerathunga, back to top">
          <img src="/logo.png" alt="" width="36" height="36" />
          <span>Viraj</span>
        </a>
        <nav className="header-nav" aria-label="Main">
          {nav.map(item => (
            <a key={item.href} href={item.href} className={`header-link${active === item.href ? ' active' : ''}`} aria-current={active === item.href ? 'location' : undefined}>
              <span data-text={item.label}>{item.label}</span>
            </a>
          ))}
        </nav>
        <a href="#get-in-touch" className="btn header-cta" onClick={() => setOpen(false)}>
          <span className="btn-label">Say hello</span>
        </a>
        <button ref={toggle} type="button" className="header-toggle" aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(v => !v)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div id="site-menu" ref={menu} className="menu" inert={!open}>
        <nav aria-label="Mobile">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} style={{ '--i': i } as React.CSSProperties} onClick={() => setOpen(false)}>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={person.phoneHref}>{person.phone}</a>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </div>
      </div>
    </header>
  );
}
