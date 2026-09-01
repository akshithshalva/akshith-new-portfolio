import React, { useEffect } from 'react';
import { ProjectItem } from '../types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  AlertCircle, 
  Terminal, 
  Layers, 
  Cpu, 
  Sparkles,
  TrendingUp,
  Zap,
  ArrowRight,
  Code2,
  FileText
} from 'lucide-react';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenLiveDemo?: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenLiveDemo }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      id="project-detail-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0c0e16] border border-white/[0.12] shadow-2xl shadow-black p-6 sm:p-8 text-left my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-project-modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-12 pb-6 border-b border-white/[0.08] mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            {project.projectType === 'personal' ? (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Personal Project · Open Source</span>
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-mono font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>Internship Project · {project.companyName || 'Enterprise Work'}</span>
              </span>
            )}

            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-300 text-xs font-mono">
              {project.category}
            </span>

            {project.isFeatured && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Featured System
              </span>
            )}
          </div>

          <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
            {project.title}
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
            {project.fullDescription}
          </p>

          {/* Action Links (GitHub & Live Demo Sandbox) */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            {onOpenLiveDemo && (
              <button
                type="button"
                id="btn-modal-open-live-demo"
                onClick={() => onOpenLiveDemo(project)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 text-xs font-bold transition-all shadow-md shadow-cyan-500/20 cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-zinc-950 animate-ping"></span>
                <span>⚡ Launch Live Interactive Sandbox</span>
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>GitHub Repository ↗</span>
              </a>
            )}

            {project.projectType === 'internship' && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-950/30 border border-blue-500/20 text-blue-200 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>Proprietary Corporate Codebase ({project.companyName || 'Enterprise'})</span>
              </div>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                <span>External Link ↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Deep-Dive Content Sections */}
        <div className="space-y-8">

          {/* Key Impact & Performance Metrics Banner */}
          {project.impactHighlights && project.impactHighlights.length > 0 && (
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/20">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold block mb-3">
                Key Performance &amp; Evaluation Metrics
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {project.impactHighlights.map((stat, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/50 border border-white/[0.08]">
                    <span className="text-sm font-bold font-mono text-cyan-300 block">
                      {stat.value}
                    </span>
                    <span className="text-xs font-semibold text-zinc-200 block mt-0.5">
                      {stat.label}
                    </span>
                    {stat.explanation && (
                      <span className="text-[11px] text-zinc-400 block mt-1 leading-snug">
                        {stat.explanation}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Structured Story Card: Problem -> Built -> My Contribution -> Result */}
          <div className="p-5 rounded-2xl bg-[#121622] border border-cyan-500/25">
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2 font-bold">
              <FileText className="w-4 h-4" />
              <span>Executive Engineering Summary (Problem → Architecture → Contribution → Result)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[11px] font-mono font-bold text-red-400 uppercase tracking-wider block mb-1">
                  1. The Problem
                </span>
                <p className="text-zinc-300 leading-relaxed text-xs">
                  {project.structuredStory.problem}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[11px] font-mono font-bold text-blue-400 uppercase tracking-wider block mb-1">
                  2. Architecture Built
                </span>
                <p className="text-zinc-300 leading-relaxed text-xs">
                  {project.structuredStory.built}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                  3. My Technical Contribution
                </span>
                <p className="text-zinc-300 leading-relaxed text-xs">
                  {project.structuredStory.myContribution}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  4. Measured Result &amp; Metric
                </span>
                <p className="text-emerald-300 leading-relaxed text-xs font-mono">
                  {project.structuredStory.result}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Architecture Diagram */}
          {project.architectureNodes && project.architectureNodes.length > 0 && (
            <div>
              <ArchitectureDiagram 
                nodes={project.architectureNodes}
                overview={project.architectureOverview}
                projectName={project.title}
              />
            </div>
          )}

          {/* Key Features */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Core Engineered Capabilities</span>
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {project.keyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400/80 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Challenges & Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Engineering Challenges */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block mb-2.5">
                Engineering Challenges Solved
              </span>
              <ul className="space-y-2 text-xs text-zinc-300">
                {project.engineeringChallenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5"></span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Results & Metrics */}
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 block mb-2.5 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" />
                <span>Measured Results &amp; Validation</span>
              </span>
              <ul className="space-y-2 text-xs text-zinc-200">
                {project.resultsAndMetrics.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Technology Badges Matrix */}
          <div className="pt-4 border-t border-white/[0.06]">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
              Technologies &amp; Libraries Used
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span 
                  key={t}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
