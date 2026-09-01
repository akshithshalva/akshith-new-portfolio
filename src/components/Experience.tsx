import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export const Experience: React.FC = () => {
  const { experiences } = portfolioData;

  const primaryExperience = experiences[0];

  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    primaryExperience?.companyProjects?.[0]?.id || null
  );

  if (!primaryExperience) return null;

  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-[#090a10] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>03 / EXPERIENCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Internship Experience
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-3xl">
            Six months of hands-on AI and full-stack engineering experience
            at{' '}
            <strong className="text-cyan-300">
              Forsys Software India Pvt. Ltd.
            </strong>{' '}
            across three enterprise projects.
          </p>
        </div>

        {/* Internship Card */}
        <div className="rounded-2xl border border-cyan-500/30 bg-[#0c0e17] overflow-hidden shadow-2xl shadow-cyan-500/5">

          {/* Internship Header */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-cyan-950/40 via-[#0d101a] to-[#0c0e17] border-b border-white/[0.08]">

            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">

              <div>

                {/* Role + Duration */}
                <div className="flex flex-wrap items-center gap-2.5 mb-3">

                  <span className="px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold uppercase tracking-wider">
                    AI / Full-Stack Intern
                  </span>

                  <span className="text-zinc-600">·</span>

                  <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-zinc-300 text-xs font-mono">
                    Jun 2025 – Nov 2025
                  </span>
                </div>

                {/* Company */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Forsys Software India Pvt. Ltd.
                </h3>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 mt-4">

                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    Jun 2025 – Nov 2025
                  </span>

                  <span className="text-zinc-700">|</span>

                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {primaryExperience.location || 'Hyderabad, Telangana, India'}
                  </span>

                  <span className="text-zinc-700">|</span>

                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-zinc-500" />
                    3 Enterprise Projects
                  </span>
                </div>

              </div>

              {/* Internship Metrics */}
              {primaryExperience.impactHighlights?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5">

                  {primaryExperience.impactHighlights.map((stat, index) => (
                    <div
                      key={index}
                      className="px-3.5 py-2 rounded-xl bg-cyan-950/50 border border-cyan-500/25 text-center font-mono min-w-[110px]"
                    >
                      <span className="block text-sm font-bold text-cyan-300">
                        {stat.value}
                      </span>

                      <span className="text-[10px] text-zinc-400 block mt-0.5">
                        {stat.label}
                      </span>
                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Internship Summary */}
            {primaryExperience.summary && (
              <p className="mt-5 text-sm text-zinc-300 leading-relaxed border-t border-white/[0.06] pt-5 max-w-4xl">
                {primaryExperience.summary}
              </p>
            )}

          </div>

          {/* Company Projects */}
          <div className="p-6 sm:p-8 bg-[#090b12]">

            <div className="mb-7">

              <h4 className="text-lg font-bold font-mono tracking-wide text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Selected Company Projects
              </h4>

              <p className="text-xs text-zinc-400 mt-1">
                Projects developed as part of the internship program at
                Forsys Software India Pvt. Ltd.
              </p>

            </div>

            <div className="space-y-6">

              {primaryExperience.companyProjects?.map((project) => {

                const isActive = activeProjectId === project.id;

                return (
                  <article
                    key={project.id}
                    id={`internship-project-${project.id}`}
                    onClick={() => setActiveProjectId(project.id)}
                    className={`
                      p-5 sm:p-6 rounded-xl border
                      transition-all duration-200 cursor-pointer
                      ${
                        isActive
                          ? 'bg-[#0f121d] border-cyan-500/40 shadow-lg shadow-cyan-500/5'
                          : 'bg-[#0b0d15] border-white/[0.07] hover:border-white/[0.14]'
                      }
                    `}
                  >

                    {/* Project Header */}
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-white/[0.06]">

                      <div>

                        <div className="flex flex-wrap items-center gap-2 mb-1">

                          <span className="px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold">
                            {project.projectNumber}
                          </span>

                          <h5 className="text-base sm:text-lg font-bold text-white">
                            {project.title}
                          </h5>

                        </div>

                        <span className="text-xs font-mono text-zinc-400">
                          {project.badge}
                        </span>

                      </div>

                      {/* Project Metrics */}
                      {project.impactHighlights?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.impactHighlights.map((stat, index) => (
                            <div
                              key={index}
                              className="px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/25 hover:border-cyan-500/50 transition-colors text-center font-mono shadow-sm"
                              title={stat.explanation}
                            >
                              <span className="block text-xs font-bold text-cyan-300">
                                {stat.value}
                              </span>
                              <span className="text-[10px] text-zinc-400 block mt-0.5 font-sans">
                                {stat.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>

                    {/* Responsibilities */}
                    <div className="py-5 space-y-3">

                      {project.responsibilities.map((bullet, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}

                    </div>

                    {/* Technologies */}
                    <div className="pt-4 border-t border-white/[0.05] flex flex-wrap items-center gap-2">

                      <span className="text-[11px] font-mono text-zinc-400 mr-1">
                        Stack:
                      </span>

                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="px-2.5 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.07] text-zinc-300 text-xs font-mono"
                        >
                          {technology}
                        </span>
                      ))}

                    </div>

                  </article>
                );
              })}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};