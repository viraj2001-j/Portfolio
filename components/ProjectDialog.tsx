'use client';
import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import ProjectMedia from './ProjectMedia';
import { lockScroll } from '@/motion/scroll';
import type { Project } from '@/data/content';

export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    const release = lockScroll();
    const opener = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      release();
      if (dialog.open) dialog.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog tone-paper"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={event => event.target === ref.current && ref.current?.close()}
    >
      <div className="dialog-body" data-lenis-prevent>
        <button type="button" className="dialog-close" onClick={() => ref.current?.close()} aria-label="Close project details">
          <X size={20} />
        </button>
        <div className="dialog-video">
          <ProjectMedia project={project} />
        </div>
        <div className="dialog-text">
          <p className="dialog-meta">{project.kind} · {project.year} · {project.status}</p>
          <h3 id="dialog-title" className="display display--sm">{project.title}</h3>
          <p>{project.long}</p>
          <h4>What it does</h4>
          <ul className="ticks">{project.features.map(f => <li key={f}>{f}</li>)}</ul>
          <h4>Built with</h4>
          <ul className="tags">{project.tech.map(t => <li key={t}>{t}</li>)}</ul>
          {project.url && (
            <a className="btn btn--ink" href={project.url} target="_blank" rel="noopener noreferrer" style={{ justifySelf: 'start', marginTop: '6px' }}>
              <span className="btn-label">Visit live site</span><ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
