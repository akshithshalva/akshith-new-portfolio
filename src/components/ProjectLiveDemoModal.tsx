import React, { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectLiveDemoModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectLiveDemoModal: React.FC<ProjectLiveDemoModalProps> = ({
  project,
  isOpen,
  onClose
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-demo-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#0c0e16] border border-white/[0.12] p-6 text-left"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 p-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="project-demo-title" className="pr-10 text-xl font-bold text-white">
          {project.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          No interactive demo is published for this project. The portfolio previously displayed a static mockup; it has been removed to avoid implying live functionality or measured results.
        </p>

        <div className="flex flex-wrap gap-3 mt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] text-sm text-white hover:bg-white/[0.12]"
            >
              <Github className="w-4 h-4" />
              View source
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] text-sm text-white hover:bg-white/[0.12]"
            >
              <ExternalLink className="w-4 h-4" />
              Open published demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
