'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION } from '@/motion/gsap';
import { useMedia } from '@/motion/useMedia';
import { scrollToTarget } from '@/motion/scroll';
import SplitHeading from '@/motion/SplitHeading';
import Reveal from '@/motion/Reveal';
import Video from '@/motion/Video';
import Tilt from '@/motion/Tilt';
import ProjectDialog from './ProjectDialog';
import ProjectImagePreview from './ProjectImagePreview';
import { person, projects, REEL_SECONDS, REEL_STARTS, PROJECT_SCROLL_SECONDS, type Project } from '@/data/content';

const SECTION_VH = 85; // scroll distance (in screens) given to each project while pinned

function Facts({ project }: { project: Project }) {
  return (
    <>
      <p className="work-meta">{[project.kind, project.year, project.status].filter(Boolean).join(' · ')}</p>
      <p className="work-short">{project.short}</p>
      {project.tech.length > 0 && <ul className="tags">{project.tech.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>}
    </>
  );
}

/** Desktop: pinned scroll scrubs the project reel and reveals screenshot projects. */
function Reel({ onOpen }: { onOpen: (p: Project) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  // Fetch the reel whole, so seeking is instant while scrubbing.
  useEffect(() => {
    const el = video.current!;
    let url = '';
    let cancelled = false;
    const type = el.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
    fetch(`/media/video/reel.${type}`)
      .then(r => r.blob())
      .then(blob => {
        if (cancelled) return;
        url = URL.createObjectURL(blob);
        el.src = url;
        el.addEventListener('loadeddata', () => setReady(true), { once: true });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  useGSAP(
    () => {
      const el = video.current!;
      const state = { target: 0, current: 0 };
      trigger.current = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: `+=${projects.length * SECTION_VH}%`,
        pin: true,
        anticipatePin: 1,
        onUpdate: self => {
          const seconds = self.progress * PROJECT_SCROLL_SECONDS;
          state.target = Math.min(seconds / REEL_SECONDS, 1);
          const index = REEL_STARTS.reduce((n, start, i) => (seconds >= start ? i : n), 0);
          if (!projects[index].video) {
            const segmentStart = REEL_STARTS[index];
            const segmentEnd = REEL_STARTS[index + 1] ?? PROJECT_SCROLL_SECONDS;
            const image = root.current?.querySelector<HTMLImageElement>('.project-image-preview img');
            image?.style.setProperty('--scroll-progress', String(gsap.utils.clamp(0, 1, (seconds - segmentStart) / (segmentEnd - segmentStart))));
          }
          setActive(prev => (prev === index ? prev : index));
        },
      });
      const tick = () => {
        if (!el.duration) return;
        state.current += (state.target - state.current) * 0.14;
        const t = state.current * (el.duration - 0.05);
        if (Math.abs(el.currentTime - t) > 0.01) el.currentTime = t;
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  useEffect(() => {
    if (projects[active].video) return undefined;
    if (!first.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const preview = root.current?.querySelector('.reel-screen .project-image-preview');
      if (preview) gsap.fromTo(preview, { autoAlpha: 0.72, scale: 0.97, y: 16 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.65, ease: 'power3.out', overwrite: true });
    }
    const frame = requestAnimationFrame(() => {
      const triggerProgress = trigger.current?.progress ?? 0;
      const seconds = triggerProgress * PROJECT_SCROLL_SECONDS;
      const start = REEL_STARTS[active];
      const end = REEL_STARTS[active + 1] ?? PROJECT_SCROLL_SECONDS;
      const image = root.current?.querySelector<HTMLImageElement>('.project-image-preview img');
      image?.style.setProperty('--scroll-progress', String(gsap.utils.clamp(0, 1, (seconds - start) / (end - start))));
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  useEffect(() => {
    const listElement = list.current;
    const activeRow = listElement?.querySelector<HTMLButtonElement>('[aria-current="true"]')?.closest<HTMLLIElement>('li');
    if (!listElement || !activeRow) return;
    const rowTop = activeRow.offsetTop;
    const rowBottom = rowTop + activeRow.clientHeight;
    if (rowTop < listElement.scrollTop || rowBottom > listElement.scrollTop + listElement.clientHeight) {
      listElement.scrollTop = Math.max(0, rowTop - (listElement.clientHeight - activeRow.clientHeight) / 2);
    }
  }, [active]);

  const jump = (i: number) => {
    const st = trigger.current;
    if (!st) return;
    const middle = (REEL_STARTS[i] + 2.25) / PROJECT_SCROLL_SECONDS;
    scrollToTarget(st.start + (st.end - st.start) * middle, { immediate: false });
  };

  // A small pulse and a light sweep each time the reel moves on to the next project.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!projects[active].video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(root.current!.querySelector('.reel-screen'), { scale: 0.975 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.6)' });
    gsap.fromTo(root.current!.querySelector('.reel-sweep'), { xPercent: -120, autoAlpha: 1 }, { xPercent: 120, duration: 0.9, ease: 'power2.inOut' });
  }, [active]);

  const current = projects[active];
  return (
    <div ref={root} className="reel">
      <div className="reel-inner wrap">
        <div className="reel-left">
          <h2 className="display display--md">Selected work</h2>
          <a className="btn btn--line work-github work-github--reel" href={person.github} target="_blank" rel="noopener noreferrer">
            <Github size={18} aria-hidden="true" /><span>View GitHub</span><ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <ol ref={list} className="reel-list">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <button type="button" aria-current={i === active ? 'true' : undefined} onClick={() => jump(i)} data-cursor="Play">
                  {p.title}
                </button>
              </li>
            ))}
          </ol>
          <div className="reel-facts" key={current.slug} aria-live="polite">
            <Facts project={current} />
            <button type="button" className="btn btn--ink" onClick={event => { event.stopPropagation(); onOpen(current); }}>
              <span className="btn-label">Read the details</span><ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <Tilt className="reel-tilt" max={6}>
        <div className="reel-screen">
          <video ref={video} muted playsInline preload="auto" poster="/media/video/reel.webp" aria-label={`Preview of ${current.title}`} className={!current.video ? 'is-hidden' : undefined} />
          {current.video ? <>
            <span className="reel-sweep" aria-hidden="true" />
            {!ready && <span className="reel-loading" role="status">Loading reel</span>}
          </> : <ProjectImagePreview project={current} key={current.slug} />}
          <div className="reel-bar" aria-hidden="true">
            {projects.map((p, i) => <i key={p.slug} className={i <= active ? 'on' : ''} />)}
          </div>
        </div>
        </Tilt>
      </div>
    </div>
  );
}

/** Phones, short screens and reduced motion: each project is its own block. */
function Stack({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="wrap stack">
      <div className="section-head work-section-head">
        <SplitHeading className="display display--md">Selected work</SplitHeading>
        <a className="btn btn--ink work-github" href={person.github} target="_blank" rel="noopener noreferrer">
          <Github size={18} aria-hidden="true" /><span>View GitHub</span><ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <ul className="stack-list">
        {projects.map(p => (
          <Reveal as="li" key={p.slug} className="stack-item" data-video-card>
            <div className="stack-video">{p.video ? <Video name={p.video} /> : <ProjectImagePreview project={p} />}</div>
            <div className="stack-text">
              <h3 className="display display--sm">{p.title}</h3>
              <Facts project={p} />
              <button type="button" className="btn btn--ink" onClick={() => onOpen(p)}>
                <span className="btn-label">Read the details</span><ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export default function Work() {
  const pinned = useMedia(DESKTOP_MOTION);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (open) url.searchParams.set('project', open.slug);
      else url.searchParams.delete('project');
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Project dialog state does not depend on URL updates.
    }
  }, [open]);

  // The pinned reel mounts after hydration and changes the page height, so re-measure everything below it.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [pinned]);

  // Deep link: /?project=fitzone opens that project.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('project');
    const found = projects.find(p => p.slug === slug);
    if (!found) return undefined;
    const frame = requestAnimationFrame(() => setOpen(found));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="projects" className="work tone-paper" tabIndex={-1}>
      {pinned ? <Reel onOpen={setOpen} /> : <Stack onOpen={setOpen} />}
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
