import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { SkillDetail, SkillTier } from '../types';
import { 
  Code2, 
  FileCode, 
  Layout, 
  Palette, 
  Zap, 
  Server, 
  Network, 
  Cpu, 
  GitBranch, 
  Bot, 
  Brain, 
  Layers, 
  Sparkles, 
  Workflow, 
  Database, 
  Share2, 
  HardDrive, 
  Box, 
  GitPullRequest,
  FolderGit2,
  ArrowRight,
  Info,
  CheckCircle2
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Code2,
  FileCode,
  Layout,
  Palette,
  Zap,
  Server,
  Network,
  Cpu,
  GitBranch,
  Bot,
  Brain,
  Layers,
  Sparkles,
  Workflow,
  Database,
  Share2,
  HardDrive,
  Box,
  GitPullRequest
};

export const Skills: React.FC = () => {
  const { skills } = portfolioData;
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail>(skills[0]);
  const [selectedTier, setSelectedTier] = useState<'All' | SkillTier>('All');

  const tiers: ('All' | SkillTier)[] = ['All', 'Core', 'Strong', 'Familiar'];

  const filteredSkills = selectedTier === 'All'
    ? skills
    : skills.filter(s => s.tier === selectedTier);

  const getTierBadgeColor = (tier: SkillTier) => {
    switch (tier) {
      case 'Core':
        return 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30';
      case 'Strong':
        return 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30';
      case 'Familiar':
        return 'text-zinc-300 bg-white/[0.06] border-white/[0.1]';
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Languages': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'Backend & APIs': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'AI / Machine Learning': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'Frontend / Web Development': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'Databases': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'DevOps & Tools': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    }
  };

  const scrollToProjects = () => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="skills" 
      className="py-20 lg:py-28 bg-[#07080d] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>02 / TECHNICAL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core Competencies &amp; Technical Stack
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            Categorized transparently by depth of hands-on application — from primary backend &amp; RAG frameworks to supporting tools.
          </p>
        </div>

        {/* Tier Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {tiers.map((tier) => {
            const count = tier === 'All' ? skills.length : skills.filter(s => s.tier === tier).length;
            return (
              <button
                key={tier}
                id={`filter-skills-tier-${tier.toLowerCase()}`}
                onClick={() => setSelectedTier(tier)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  selectedTier === tier
                    ? 'bg-cyan-400 text-zinc-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-white/[0.03] text-zinc-400 hover:text-zinc-200 border border-white/[0.06] hover:bg-white/[0.06]'
                }`}
              >
                <span>{tier === 'All' ? 'All Skills' : `${tier} Skills`}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  selectedTier === tier ? 'bg-zinc-950 text-cyan-300' : 'bg-white/[0.08] text-zinc-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: Interactive Skills Grid + Skill Inspector Drawer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Grid: Skill Badges / Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredSkills.map((skill) => {
              const IconComponent = iconMap[skill.iconName] || Code2;
              const isSelected = selectedSkill.name === skill.name;

              return (
                <div
                  key={skill.name}
                  id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setSelectedSkill(skill)}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#121520] border-cyan-500/40 shadow-lg shadow-cyan-500/5 translate-x-1'
                      : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.12]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-lg ${getCategoryColor(skill.category)}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white tracking-tight">
                          {skill.name}
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-400 block">
                          {skill.category}
                        </span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${getTierBadgeColor(skill.tier)}`}>
                      {skill.tier}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {skill.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>Used in {skill.relatedProjects.length} project{skill.relatedProjects.length === 1 ? '' : 's'}</span>
                    <span className={`text-[11px] font-medium transition-colors ${isSelected ? 'text-cyan-400' : 'text-zinc-500'}`}>
                      View Details →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Deep-Dive Skill Detail Inspector */}
          <div className="lg:col-span-5 sticky top-24">
            <div 
              id="skill-detail-inspector"
              className="p-6 rounded-2xl bg-[#0d1018] border border-cyan-500/25 shadow-2xl shadow-black/80 relative"
            >
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <Info className="w-4 h-4" />
                  <span>SKILL BREAKDOWN</span>
                </div>
                <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${getTierBadgeColor(selectedSkill.tier)}`}>
                  {selectedSkill.level}
                </span>
              </div>

              {/* Title & Category */}
              <div className="mb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2.5 rounded-xl ${getCategoryColor(selectedSkill.category)}`}>
                    {React.createElement(iconMap[selectedSkill.iconName] || Code2, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {selectedSkill.name}
                    </h3>
                    <span className="text-xs font-mono text-zinc-400">
                      Domain: {selectedSkill.category}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed mt-3 p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                  {selectedSkill.description}
                </p>
              </div>

              {/* Where I Used It Section */}
              <div className="mb-5">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  Applied In Workflows
                </span>
                <div className="space-y-1.5">
                  {selectedSkill.whereUsed.map((useCase, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-2.5 p-2 rounded-lg bg-white/[0.02] border border-white/[0.04] text-xs text-zinc-300 font-mono"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                      <span>{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Projects Section */}
              <div>
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  Related Projects &amp; Implementations
                </span>
                <div className="space-y-1.5">
                  {selectedSkill.relatedProjects.map((project, idx) => (
                    <button
                      key={idx}
                      onClick={scrollToProjects}
                      className="w-full flex items-center justify-between p-2 rounded-lg bg-cyan-950/20 hover:bg-cyan-950/40 border border-cyan-500/20 hover:border-cyan-500/40 text-xs text-cyan-300 text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <FolderGit2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">{project}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-1 transition-transform shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
