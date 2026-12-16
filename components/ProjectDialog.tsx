'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import Video from '@/motion/Video';
import { gsap } from '@/motion/gsap';
import { lockScroll } from '@/motion/scroll';
import type { Project } from '@/data/content';
import ProjectImagePreview from './ProjectImagePreview';
import { person } from '@/data/content';

export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const release = lockScroll();
    const focusFrame = requestAnimationFrame(() => closeButton.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(panel.current?.querySelectorAll('.dialog-text > *') ?? [], { y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.04, ease: 'power3.out' });
      const preview = panel.current?.querySelector('.dialog-video');
      if (preview) gsap.from(preview, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' });
    });

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      media.revert();
      release();
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal((
    <div className="project-overlay" data-lenis-prevent onClick={event => event.target === event.currentTarget && onClose()}>
      <section ref={panel} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1}>
        <header className="dialog-head">
          <div>
            <h3 id="dialog-title" className="dialog-title">{project.title}</h3>
            <p className="dialog-meta">
              {project.status && <span className="dialog-chip">{project.status}</span>}
              {project.year && <span>{project.year}</span>}
              <span>{project.category}</span>
            </p>
          </div>
          <button ref={closeButton} type="button" className="dialog-close" onClick={onClose} aria-label="Close project details">
            <X size={20} />
          </button>
        </header>
        <div className="dialog-content" data-lenis-prevent>
          <div className="dialog-video">
            {project.video ? <Video name={project.video} /> : <ProjectImagePreview project={project} />}
          </div>
          <div className="dialog-text">
            <h4>About this project</h4>
            <p>{project.long}</p>
            <h4>Key features</h4>
            <ul className="ticks">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            {project.tech.length > 0 && <>
              <h4>Technologies used</h4>
              <ul className="tags">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </>}
            <div className="dialog-actions">
              {project.demoUrl ? (
                <a className="dialog-action dialog-action--demo" href={project.demoUrl} target="_blank" rel="noreferrer">View Live Demo</a>
              ) : (
                <span className="dialog-action dialog-action--demo is-unavailable" aria-disabled="true" title="A live demo link has not been added yet">View Live Demo</span>
              )}
              <a className="dialog-action dialog-action--source" href={project.sourceUrl || person.github} target="_blank" rel="noreferrer">View Source Code</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  ), document.body);
}
