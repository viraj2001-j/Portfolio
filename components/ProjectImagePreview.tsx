'use client';
import { useState } from 'react';
import type { Project } from '@/data/content';

export default function ProjectImagePreview({ project }: { project: Project }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className="project-image-preview" key={project.slug}>
      {missing || !project.image ? (
        <p>Project screenshot is unavailable.</p>
      ) : (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}
