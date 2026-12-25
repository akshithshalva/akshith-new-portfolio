import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ProjectLiveDemoModal } from './ProjectLiveDemoModal';
import { Briefcase, FolderGit2, Sparkles } from 'lucide-react';

export const Projects: React.FC = () => {
  const { projects } = portfolioData;

  const [selectedProject, setSelectedProject] =
    useState<ProjectItem | null>(null);

  const [liveDemoProject, setLiveDemoProject] =
    useState<ProjectItem | null>(null);

  const [activeFilter, setActiveFilter] =
    useState<string>('All');

  const filterOptions = [
    { label: 'All Projects (5)', value: 'All' },
    { label: 'Company / Internship (3)', value: 'company' },
    { label: 'Personal Projects (2)', value: 'personal' },
    { label: 'AI / ML & RAG', value: 'AI / ML & RAG' },
    { label: 'Backend & Systems', value: 'Backend & Distributed' },
    { label: 'Frontend / Web', value: 'Frontend / Web' },
  ];

  const companyProjects = projects.filter(p => p.projectType === 'internship');
  const personalProjects = projects.filter(p => p.projectType === 'personal');

  const getFilteredList = () => {
    if (activeFilter === 'All') return projects;
    if (activeFilter === 'company') return companyProjects;
    if (activeFilter === 'personal') return personalProjects;
    return projects.filter(p => p.category === activeFilter);
  };

  const currentDisplayList = getFilteredList();

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-[#07080d] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>04 / FEATURED PROJECTS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Engineered Projects
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Enterprise Graph RAG and microservice deliverables alongside independent full-stack systems and predictive machine learning models.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#0d0f17] p-1.5 rounded-xl border border-white/[0.06] self-start md:self-auto">
            {filterOptions.map((filter) => (
              <button
                key={filter.value}
                id={`filter-project-${filter.value.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setActiveFilter(filter.value)}
                className={`
                  px-3 py-1.5 rounded-lg text-xs
                  transition-all cursor-pointer font-mono
                  ${
                    activeFilter === filter.value
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm font-semibold'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }
                `}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Split: When "All" is active, render clearly separated subsections */}
        {activeFilter === 'All' ? (
          <div className="space-y-16">
            
            {/* SUBSECTION 1: Company / Internship Projects */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-cyan-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-950/70 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-sm">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
                      <span>Company / Internship Projects</span>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
                        Forsys Software · 3 Enterprise Projects
                      </span>
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Enterprise Graph RAG, vector retrieval systems, and AI explainability microservices engineered during internship.
                    </p>
                  </div>
                </div>

                <a
                  href="#experience"
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 shrink-0 self-start sm:self-auto"
                >
                  <span>View Internship Timeline &amp; Metrics →</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {companyProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={(p) => setSelectedProject(p)}
                    onOpenLiveDemo={(p) => setLiveDemoProject(p)}
                  />
                ))}
              </div>
            </div>

            {/* SUBSECTION 2: Personal Projects */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-950/70 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-sm">
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
                      <span>Personal Projects</span>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300">
                        2 Personal Projects on GitHub
                      </span>
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Independently designed time-series ML forecasting models and transactional booking architectures with live interactive sandboxes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {personalProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={(p) => setSelectedProject(p)}
                    onOpenLiveDemo={(p) => setLiveDemoProject(p)}
                  />
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Filtered View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {currentDisplayList.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
                onOpenLiveDemo={(p) => setLiveDemoProject(p)}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {currentDisplayList.length === 0 && (
          <div className="py-16 text-center text-zinc-500 text-sm">
            No projects found matching the selected filter.
          </div>
        )}

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenLiveDemo={(project) => {
            setSelectedProject(null);
            setLiveDemoProject(project);
          }}
        />

        {/* Live Demo Modal */}
        <ProjectLiveDemoModal
          project={liveDemoProject}
          isOpen={!!liveDemoProject}
          onClose={() => setLiveDemoProject(null)}
        />

      </div>
    </section>
  );
};
