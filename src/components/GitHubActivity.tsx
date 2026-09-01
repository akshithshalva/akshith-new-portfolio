import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Github, 
  GitBranch, 
  Star, 
  ExternalLink, 
  Terminal, 
  FolderGit2, 
  Code2,
  CheckCircle2,
  Cpu,
  Binary,
  Layers,
  Award,
  BookOpen,
  Sparkles
} from 'lucide-react';

export const GitHubActivity: React.FC = () => {
  const { personal } = portfolioData;
  const [activeView, setActiveView] = useState<'all' | 'dsa' | 'repos'>('all');

  const codingProfiles = [
    {
      id: 'leetcode',
      platform: 'LeetCode',
      username: 'Akshithshalva',
      url: personal.leetcode || 'https://leetcode.com/u/Akshithshalva/',
      iconBg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
      badge: 'Competitive Programming & DSA',
      highlight: 'Active Problem Solver',
      summary: 'Practicing algorithmic problem solving, time/space complexity optimization, and data structure manipulation.',
      skills: [
        'Data Structures & Algorithms',
        'Arrays & Two Pointers',
        'Binary Search & Sliding Window',
        'Trees & Binary Search Trees',
        'Graph Traversal (BFS / DFS)',
        'Dynamic Programming Fundamentals',
        'SQL Query Optimization'
      ]
    },
    {
      id: 'geeksforgeeks',
      platform: 'GeeksforGeeks',
      username: 'shalvaa1u4h',
      url: personal.geeksforgeeks || 'https://www.geeksforgeeks.org/profile/shalvaa1u4h',
      iconBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
      badge: 'CS Fundamentals & DSA Practice',
      highlight: 'Core CS Foundations',
      summary: 'Practicing foundational computer science topics, operating system concepts, DBMS architecture, and coding practice problems.',
      skills: [
        'Data Structures (Linked Lists, Stacks, Queues)',
        'Object-Oriented Programming (OOP)',
        'Database Management Systems (DBMS / ACID)',
        'Operating Systems & Concurrency',
        'Algorithm Analysis & Big-O Notation',
        'Greedy Algorithms & Recursion'
      ]
    },
    {
      id: 'github',
      platform: 'GitHub',
      username: 'akshithshalva',
      url: personal.github,
      iconBg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
      badge: 'Open Source & Full-Stack Systems',
      highlight: 'Active Codebase Contributor',
      summary: 'Engineered enterprise AI and backend systems including Graph RAG pipelines, FastAPI asynchronous microservices, Django web platforms, and deep learning architectures.',
      skills: [
        'Python 3.11 & FastAPI Microservices',
        'LangChain & FAISS Semantic Vector Search',
        'Neo4j Knowledge Graphs & Cypher',
        'Django MVC & MySQL Relational Schemas',
        'React 19 & Modern Web Architecture',
        'Docker Containerized Microservices'
      ]
    }
  ];

  const repositories = [
    {
      name: "AI-Trader-stock-market-prediction",
      description: "Full-stack predictive finance application with FastAPI, React 19, and LSTM neural price forecasting with MAE/RMSE metrics.",
      language: "Python / FastAPI",
      langColor: "bg-cyan-400",
      category: "Personal · Open Source",
      branch: "main",
      url: "https://github.com/akshithshalva/AI-Trader-stock-market-prediction"
    },
    {
      name: "airline",
      description: "Transactional flight booking and passenger reservation platform with Django MVC and MySQL with row-level locks.",
      language: "Python / Django",
      langColor: "bg-emerald-400",
      category: "Personal · Open Source",
      branch: "main",
      url: "https://github.com/akshithshalva/airline"
    },
    {
      name: "Certifications",
      description: "Repository cataloging verified certifications, specialization coursework, and engineering simulation badges.",
      language: "Documentation",
      langColor: "bg-amber-400",
      category: "Credentials & Badges",
      branch: "main",
      url: "https://github.com/akshithshalva/Certifications"
    }
  ];

  const languageBreakdown = [
    { name: "Python", percentage: "58%", color: "bg-cyan-400" },
    { name: "JavaScript / TypeScript", percentage: "24%", color: "bg-amber-400" },
    { name: "SQL & Cypher", percentage: "12%", color: "bg-indigo-400" },
    { name: "HTML / CSS", percentage: "6%", color: "bg-emerald-400" }
  ];

  return (
    <section 
      id="code-activity" 
      className="py-16 lg:py-24 bg-[#090a10] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-2.5">
              <Code2 className="w-3.5 h-3.5" />
              <span>06 / CODING PROFILES &amp; PROBLEM SOLVING</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Coding Profiles &amp; Technical Problem Solving
            </h2>
            <p className="text-zinc-400 text-sm mt-1.5 max-w-2xl">
              Consistent practice across Data Structures, Algorithms, Core CS Fundamentals, and open-source system repositories.
            </p>
          </div>

          {/* Platform Quick Badges */}
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <a
              href={personal.leetcode || 'https://leetcode.com/u/Akshithshalva/'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/30 text-amber-300 text-xs font-mono transition-colors"
            >
              <span>LeetCode: @Akshithshalva</span>
              <ExternalLink className="w-3 h-3 text-amber-400" />
            </a>

            <a
              href={personal.geeksforgeeks || 'https://www.geeksforgeeks.org/profile/shalvaa1u4h'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 text-xs font-mono transition-colors"
            >
              <span>GFG: @shalvaa1u4h</span>
              <ExternalLink className="w-3 h-3 text-emerald-400" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-cyan-400" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-cyan-400" />
            </a>
          </div>
        </div>

        {/* 3 Dedicated Coding Profile Cards: LeetCode, GeeksforGeeks, and GitHub */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {codingProfiles.map((profile) => (
            <div
              key={profile.id}
              id={`profile-card-${profile.id}`}
              className="rounded-2xl bg-[#0c0e15] border border-white/[0.08] hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl relative overflow-hidden"
            >
              <div>
                {/* Profile Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2.5 rounded-xl border ${profile.iconBg} font-mono font-bold text-xs`}>
                      {profile.platform === 'LeetCode' && <Binary className="w-4 h-4" />}
                      {profile.platform === 'GeeksforGeeks' && <BookOpen className="w-4 h-4" />}
                      {profile.platform === 'GitHub' && <Github className="w-4 h-4" />}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {profile.platform}
                      </h3>
                      <span className="text-xs font-mono text-zinc-400 block">
                        @{profile.username}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.08]">
                    Active Profile
                  </span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  {profile.summary}
                </p>

                {/* Key Focus / Topics */}
                <div className="space-y-1.5 mb-5">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                    Core Topics &amp; Practice Focus:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.slice(0, 4).map((skill, idx) => (
                      <span 
                        key={idx}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Profile Card Footer Link */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-400">
                  {profile.badge}
                </span>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 hover:underline"
                >
                  <span>View Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Code Stack Distribution Bar */}
        <div className="p-5 rounded-2xl bg-[#0c0e15] border border-white/[0.07] mb-8">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
            <span>Primary Technology Distribution Across Applied Work</span>
            <span className="text-cyan-400 font-semibold">Technology Distribution Across Projects</span>
          </div>

          {/* Segmented Bar */}
          <div className="h-2.5 w-full rounded-full bg-zinc-800 flex overflow-hidden mb-3">
            {languageBreakdown.map((lang, idx) => (
              <div
                key={idx}
                style={{ width: lang.percentage }}
                className={`h-full ${lang.color}`}
                title={`${lang.name}: ${lang.percentage}`}
              />
            ))}
          </div>

          {/* Language Legend */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-zinc-300">
            {languageBreakdown.map((lang, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${lang.color}`}></span>
                <span className="text-zinc-300">{lang.name}</span>
                <span className="text-zinc-500 text-[11px]">({lang.percentage})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <span>Public Open-Source Repositories</span>
            </h3>
            <span className="text-xs font-mono text-zinc-500">
              Direct GitHub Links
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {repositories.map((repo, idx) => (
              <a
                key={idx}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-xl bg-[#0c0e15] border border-white/[0.06] hover:border-cyan-500/40 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-cyan-400 font-mono font-semibold text-sm group-hover:underline">
                      <FolderGit2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.06]">
                      {repo.category}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-3 border-t border-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${repo.langColor}`}></span>
                    <span className="text-zinc-300">{repo.language}</span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-400 group-hover:text-cyan-400">
                    <Github className="w-3 h-3" />
                    <span>View Repo ↗</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Enterprise & Internship Codebases Notice */}
          <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-300">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>
              <span>
                <strong className="text-white">Enterprise &amp; Internship Codebases</strong>: Systems engineered at <strong>Forsys Software India Pvt. Ltd.</strong> are proprietary; detailed case studies, metrics, and interactive sandboxes are featured in the Projects section above.
              </span>
            </div>
            <a 
              href="#projects"
              className="font-mono text-cyan-400 hover:text-cyan-300 text-xs font-semibold shrink-0"
            >
              View Case Studies →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
