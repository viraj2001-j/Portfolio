'use client';
import { useEffect, useState } from 'react';
import Video from '@/motion/Video';
import type { Project } from '@/data/content';

/** Renders either the project's video clip or a crossfading screenshot gallery inside the same frame. */
export default function ProjectMedia({ project, activeIndex }: { project: Project; activeIndex?: number }) {
  const images = project.images ?? [];
  const [autoIndex, setAutoIndex] = useState(0);

  useEffect(() => {
    if (activeIndex !== undefined || images.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setAutoIndex(i => (i + 1) % images.length), 3600);
    return () => clearInterval(id);
  }, [activeIndex, images.length]);

  if (project.video) {
    return <Video name={project.video} />;
  }

  const shown = activeIndex !== undefined ? activeIndex % Math.max(1, images.length) : autoIndex % Math.max(1, images.length);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: 'var(--ink-2)' }}>
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${project.title} preview ${images.length > 1 ? i + 1 : ''}`.trim()}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            opacity: i === shown ? 1 : 0,
            transition: 'opacity 0.65s ease',
          }}
        />
      ))}
    </div>
  );
}
