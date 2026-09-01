import React from 'react';
import { ProjectItem } from '../types';
import { 
  ArrowUpRight, 
  Sparkles, 
  Github, 
  ExternalLink,
  Layers,
  Cpu,
  CheckCircle2,
  GitBranch
} from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  onOpenLiveDemo?: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, onOpenLiveDemo }) => {
  return (
    <div
      id={`project-card-${project.id}`}
      className="group relative rounded-2xl bg-[#0c0e17] border border-white/[0.08] hover:border-cyan-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-950/40 text-left overflow-hidden"
    >
      {/* Top Ambient Glow */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-500 pointer-events-none"></div>

      <div>
        {/* Top Header: Category & Provenance Badge (Personal vs Company) */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            {project.projectType === 'personal' ? (
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 flex items-center gap-1.5 font-semibold shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Personal Project</span>
              </span>
            ) : (
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-blue-950/60 border border-blue-500/30 text-blue-300 flex items-center gap-1.5 font-semibold shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>Enterprise / Internship</span>
              </span>
            )}

            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400 group-hover:text-cyan-300 transition-colors">
              {project.category}
            </span>

            {project.isFeatured && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Featured
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            title="Inspect Architecture Specs & Case Study"
            className="w-8 h-8 rounded-lg bg-white/[0.03] group-hover:bg-cyan-400 group-hover:text-zinc-950 border border-white/[0.06] group-hover:border-transparent flex items-center justify-center text-zinc-400 transition-all duration-200 cursor-pointer shrink-0 shadow-sm"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onSelect(project)}
          className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-cyan-200 transition-colors mb-3 cursor-pointer"
        >
          {project.title}
        </h3>

        {/* Short Summary */}
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4 font-normal">
          {project.shortDescription}
        </p>

        {/* Project Impact Metrics & Evaluation Highlights */}
        {project.impactHighlights && project.impactHighlights.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {project.impactHighlights.map((stat, idx) => (
              <div 
                key={idx}
                className="p-2.5 rounded-xl bg-black/50 border border-cyan-500/25 hover:border-cyan-500/40 transition-colors flex flex-col shadow-inner"
                title={stat.explanation}
              >
                <span className="text-xs font-bold font-mono text-cyan-300">
                  {stat.value}
                </span>
                <span className="text-[10px] text-zinc-400 font-medium truncate mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Structured Story Breakdown: Problem -> Built -> My Contribution -> Result */}
        <div className="space-y-2.5 mb-5 p-3.5 rounded-xl bg-black/40 border border-white/[0.06] text-xs">
          <div>
            <span className="text-[11px] font-mono font-bold text-red-400 uppercase tracking-wider block mb-0.5">
              Problem
            </span>
            <p className="text-zinc-300 text-[12px] leading-relaxed">
              {project.structuredStory.problem}
            </p>
          </div>

          <div className="pt-2 border-t border-white/[0.04]">
            <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-0.5">
              My Contribution
            </span>
            <p className="text-zinc-300 text-[12px] leading-relaxed">
              {project.structuredStory.myContribution}
            </p>
          </div>

          <div className="pt-2 border-t border-white/[0.04]">
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-0.5">
              Result &amp; Metric
            </span>
            <p className="text-emerald-300 text-[12px] leading-relaxed font-mono">
              {project.structuredStory.result}
            </p>
          </div>
        </div>

        {/* Mini Architecture Flow Preview */}
        {project.architectureNodes && project.architectureNodes.length > 0 && (
          <div className="mb-5 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1.5">
              Pipeline Stages
            </span>
            <div className="flex items-center gap-1.5 flex-wrap text-[11px] font-mono text-zinc-300">
              {project.architectureNodes.map((node, i) => (
                <React.Fragment key={node.id}>
                  <span className="px-1.5 py-0.5 rounded bg-black/50 border border-white/[0.06] text-zinc-300 text-[10px]">
                    {node.title.split(' ')[0]}
                  </span>
                  {i < project.architectureNodes.length - 1 && (
                    <span className="text-zinc-500 text-[10px]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer: Tech Stack Badges & Quick Action Links */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-zinc-400 group-hover:text-zinc-300 transition-all"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.02] text-zinc-500">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 sm:gap-3">
            {onOpenLiveDemo && (
              <button
                type="button"
                id={`btn-live-demo-${project.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLiveDemo(project);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-950/90 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 font-semibold text-[11px] transition-all cursor-pointer shadow-sm shadow-cyan-950/50"
                title="Launch Live Interactive Sandbox"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                <span>⚡ Live Demo</span>
              </button>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                onClick={(e) => e.stopPropagation()}
                title="View Open-Source Repository"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub ↗</span>
              </a>
            ) : (
              <span 
                className="hidden sm:inline-flex items-center gap-1 text-[11px] text-zinc-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/[0.06]"
                title="Corporate Enterprise Project (Proprietary Repository)"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                <span>{project.companyName || 'Enterprise'}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-zinc-300 hover:text-cyan-300 flex items-center gap-1 font-medium cursor-pointer"
          >
            <span>{project.projectType === 'internship' ? 'Case Study →' : 'Architecture →'}</span>
          </button>
        </div>
      </div>

    </div>
  );
};
