'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION } from '@/motion/gsap';
import { useMedia } from '@/motion/useMedia';
import { scrollToTarget } from '@/motion/scroll';
import SplitHeading from '@/motion/SplitHeading';
import Reveal from '@/motion/Reveal';
import ProjectMedia from './ProjectMedia';
import ProjectDialog from './ProjectDialog';
import { projects, REEL_STARTS, type Project } from '@/data/content';

const SECTION_VH = 85; // scroll distance (in screens) given to each project while pinned

function Facts({ project }: { project: Project }) {
  return (
    <>
      <p className="work-meta">{project.kind} · {project.year} · {project.status}</p>
      <p className="work-short">{project.short}</p>
      <ul className="tags">{project.tech.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
    </>
  );
}

/** Desktop: the section pins and scrolling plays one reel through all projects. */
function Reel({ onOpen }: { onOpen: (p: Project) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [subImage, setSubImage] = useState(0);
  const [ready, setReady] = useState(false);
  const reelCount = REEL_STARTS.length;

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
          const raw = self.progress * projects.length;
          const index = Math.min(projects.length - 1, Math.floor(raw));
          const local = raw - index;
          state.target = Math.min(1, raw / reelCount);
          setActive(prev => (prev === index ? prev : index));
          const imgs = projects[index]?.images;
          if (imgs && imgs.length > 1) {
            const sub = Math.min(imgs.length - 1, Math.floor(local * imgs.length));
            setSubImage(prev => (prev === sub ? prev : sub));
          } else {
            setSubImage(0);
          }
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
    const container = list.current;
    const btn = container?.children[active]?.querySelector('button');
    if (!container || !btn || container.scrollHeight <= container.clientHeight) return;
    const top = btn.offsetTop - container.offsetTop;
    const bottom = top + btn.offsetHeight;
    if (top < container.scrollTop) container.scrollTop = top;
    else if (bottom > container.scrollTop + container.clientHeight) container.scrollTop = bottom - container.clientHeight;
  }, [active]);

  const jump = (i: number) => {
    const st = trigger.current;
    if (!st) return;
    const middle = (i + 0.5) / projects.length;
    scrollToTarget(st.start + (st.end - st.start) * middle, { immediate: false });
  };

  const current = projects[active];
  const isImageProject = !current.video && Boolean(current.images?.length);
  return (
    <div ref={root} className="reel">
      <div className="reel-inner wrap">
        <div className="reel-left">
          <h2 className="display display--md">Selected work</h2>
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
            <button type="button" className="btn btn--ink" onClick={() => onOpen(current)}>
              <span className="btn-label">Read the details</span><ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="reel-screen">
          <video ref={video} muted playsInline preload="auto" poster="/media/video/reel.webp" aria-label={`Preview of ${current.title}`} />
          {isImageProject && (
            <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
              <ProjectMedia project={current} activeIndex={subImage} />
            </div>
          )}
          {!ready && !isImageProject && <span className="reel-loading" role="status">Loading reel</span>}
          <div className="reel-bar" aria-hidden="true" style={{ zIndex: 2 }}>
            {projects.map((p, i) => <i key={p.slug} className={i <= active ? 'on' : ''} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phones, short screens and reduced motion: each project is its own block. */
function Stack({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="wrap stack">
      <div className="section-head"><SplitHeading className="display display--md">Selected work</SplitHeading></div>
      <ul className="stack-list">
        {projects.map(p => (
          <Reveal as="li" key={p.slug} className="stack-item" data-video-card>
            <div className="stack-video"><ProjectMedia project={p} /></div>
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

  const show = useCallback((project: Project | null) => {
    setOpen(project);
    const url = new URL(window.location.href);
    if (project) url.searchParams.set('project', project.slug);
    else url.searchParams.delete('project');
    window.history.replaceState(null, '', url);
  }, []);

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
      {pinned ? <Reel onOpen={show} /> : <Stack onOpen={show} />}
      {open && <ProjectDialog project={open} onClose={() => show(null)} />}
    </section>
  );
}
