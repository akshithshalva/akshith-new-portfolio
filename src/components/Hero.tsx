import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { AkshithAvatar } from './AkshithAvatar';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Terminal, 
  Cpu, 
  Database, 
  Server, 
  Globe, 
  Zap,
  Bot,
  Sparkles,
  CheckCircle2,
  MapPin,
  ExternalLink,
  Github,
  Linkedin,
  Layers,
  Code2,
  ShieldCheck
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenAskAkshith: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenContact, onOpenAskAkshith }) => {
  const [heroView, setHeroView] = useState<'profile' | 'architecture'>('profile');
  const [selectedNode, setSelectedNode] = useState<string>('aiml');

  // System Architecture Nodes for the visualizer
  const systemNodes = [
    {
      id: 'client',
      title: 'Frontend Client Layer',
      tech: 'React.js · Tailwind CSS · TypeScript',
      icon: Globe,
      badge: 'Client Layer',
      description: 'Responsive user interfaces rendering financial charts, conversational AI streams, and interactive control panels with low-latency client state.',
      metric: 'React & Tailwind'
    },
    {
      id: 'fastapi',
      title: 'API Gateway & Routing',
      tech: 'FastAPI · Async Python · Pydantic',
      icon: Zap,
      badge: 'API Gateway',
      description: 'Asynchronous REST endpoints with strict Pydantic validation schemas, dependency injection, and reliable API contracts.',
      metric: 'Async REST'
    },
    {
      id: 'aiml',
      title: 'AI / ML & Retrieval Engine',
      tech: 'RAG · Graph RAG · Gemini · Neo4j · FAISS',
      icon: Cpu,
      badge: 'Intelligence Layer',
      description: 'Citation-grounded retrieval pipelines, Neo4j multi-hop relationship traversal, Gemini LLM reasoning, and neural time-series forecasting.',
      metric: 'RAG & Graph RAG'
    },
    {
      id: 'backend',
      title: 'Core Backend Service',
      tech: 'Python · Django · Worker Pools · Docker',
      icon: Server,
      badge: 'Service Layer',
      description: 'Business logic orchestration, transactional integrity, relational schema migrations, and asynchronous background worker processing.',
      metric: 'Relational DB · ACID'
    },
    {
      id: 'storage',
      title: 'Databases & Vector Stores',
      tech: 'Neo4j · FAISS · MySQL 8.0',
      icon: Database,
      badge: 'Storage Layer',
      description: 'Relational schemas (MySQL), graph knowledge topologies (Neo4j), and dense vector embeddings (FAISS).',
      metric: 'Graph + Vector + Relational'
    }
  ];

  const activeNodeData = systemNodes.find(n => n.id === selectedNode) || systemNodes[2];

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center bg-grid-pattern border-b border-white/[0.06] overflow-hidden"
    >
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Developer Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tech Role Tag */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-6 shadow-sm shadow-cyan-950/50 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="font-semibold tracking-tight">{portfolioData.personal.name}</span>
              <span className="text-zinc-500">|</span>
              <span className="text-zinc-300">{portfolioData.personal.headline}</span>
            </div>

            {/* Main Name & Value Proposition */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12]">
              Engineering Scalable Backends &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400">
                Applied AI Pipelines
              </span>
            </h1>

            {/* Sub-headline / Description */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mb-8 leading-relaxed font-normal">
              {portfolioData.personal.subheadline}
            </p>

            {/* Action Buttons (CTAs) */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-10">
              <button
                id="hero-cta-view-work"
                onClick={() => handleScrollTo('#projects')}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 text-zinc-950 font-bold text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-cta-ask-akshith"
                onClick={onOpenAskAkshith}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#101422] hover:bg-[#161c30] text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/60 font-semibold text-sm transition-all duration-200 cursor-pointer shadow-md hover:-translate-y-0.5 group"
              >
                <Bot className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>Ask Akshith AI</span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-950/80 text-[10px] font-mono text-cyan-300 border border-cyan-500/40">
                  RAG
                </span>
              </button>

              <button
                id="hero-cta-resume"
                onClick={onOpenResume}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] text-zinc-200 hover:text-white border border-white/[0.12] text-xs font-mono transition-all duration-200 hover:-translate-y-0.5 group cursor-pointer"
              >
                <Download className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                <span>Resume / CV</span>
              </button>
            </div>

            {/* Technical Highlights Matrix (Competencies & Core Architecture) */}
            <div className="pt-6 border-t border-white/[0.08] w-full grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="flex flex-col p-3 rounded-xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] hover:border-cyan-500/30 transition-colors">
                <span className="text-xs font-bold font-mono text-cyan-400">Applied AI &amp; RAG</span>
                <span className="text-xs font-semibold text-zinc-200 mt-1">Graph RAG · FAISS</span>
                <span className="text-[11px] text-zinc-400 mt-0.5">LangChain · Gemini</span>
              </div>
              <div className="flex flex-col p-3 rounded-xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] hover:border-teal-500/30 transition-colors">
                <span className="text-xs font-bold font-mono text-teal-400">Backend Systems</span>
                <span className="text-xs font-semibold text-zinc-200 mt-1">FastAPI &amp; Python</span>
                <span className="text-[11px] text-zinc-400 mt-0.5">Async REST Services</span>
              </div>
              <div className="flex flex-col p-3 rounded-xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] hover:border-sky-500/30 transition-colors">
                <span className="text-xs font-bold font-mono text-sky-400">Databases &amp; Graphs</span>
                <span className="text-xs font-semibold text-zinc-200 mt-1">Neo4j &amp; MySQL</span>
                <span className="text-[11px] text-zinc-400 mt-0.5">Cypher · ACID Storage</span>
              </div>
              <div className="flex flex-col p-3 rounded-xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] hover:border-emerald-500/30 transition-colors">
                <span className="text-xs font-bold font-mono text-emerald-400">Enterprise Work</span>
                <span className="text-xs font-semibold text-zinc-200 mt-1">Forsys Software</span>
                <span className="text-[11px] text-zinc-400 mt-0.5">3 Enterprise Projects</span>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Profile & Interactive Architecture Hub */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl bg-[#0c0e17] border border-cyan-500/25 p-5 sm:p-6 shadow-2xl shadow-black/90 backdrop-blur-xl">
              
              {/* Tab Switcher: Profile Card vs Architecture Visualizer */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/50 border border-white/[0.06]">
                  <button
                    type="button"
                    id="hero-tab-profile"
                    onClick={() => setHeroView('profile')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      heroView === 'profile'
                        ? 'bg-cyan-500 text-zinc-950 shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Profile Card
                  </button>
                  <button
                    type="button"
                    id="hero-tab-architecture"
                    onClick={() => setHeroView('architecture')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      heroView === 'architecture'
                        ? 'bg-cyan-500 text-zinc-950 shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    System Flow
                  </button>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-[11px] font-mono">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span>AI &amp; Backend Engineer</span>
                </div>
              </div>

              {/* VIEW 1: Executive Profile Showcase with Real Photo */}
              {heroView === 'profile' && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  
                  {/* Photo + Identity Details */}
                  <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-gradient-to-br from-[#101422] to-[#090b12] border border-white/[0.08]">
                    
                    {/* Real Photo Avatar */}
                    <div className="relative shrink-0">
                      <AkshithAvatar 
                        size="hero" 
                        showStatus={true} 
                        showGlow={true}
                        bordered={true}
                      />
                    </div>

                    {/* Personal Highlights */}
                    <div className="text-center sm:text-left space-y-1.5">
                      <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-mono text-cyan-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>AI &amp; Backend Engineer</span>
                      </div>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {portfolioData.personal.name}
                      </h3>
                      <div className="flex items-center justify-center sm:justify-start gap-1 text-xs text-zinc-400">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        <span>Hyderabad, Telangana, India</span>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-1.5 justify-center sm:justify-start">
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                          B.Tech CSE(AIML) (2026)
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                          1 Internship · 3 Enterprise Projects
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Core Stack Badges */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                      Core Stack
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-2 text-zinc-300">
                        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                        <span>FastAPI &amp; Python 3.11</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-2 text-zinc-300">
                        <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                        <span>Graph RAG &amp; Neo4j</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-2 text-zinc-300">
                        <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                        <span>FAISS Vector Search</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-2 text-zinc-300">
                        <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                        <span>Django &amp; MySQL 8.0</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Profile Actions */}
                  <div className="pt-2 flex items-center justify-between gap-3 text-xs font-mono">
                    <button
                      onClick={onOpenContact}
                      className="flex-1 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Contact Directly</span>
                    </button>
                    <a
                      href={portfolioData.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
                      title="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={portfolioData.personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              )}

              {/* VIEW 2: Interactive System Architecture Flow */}
              {heroView === 'architecture' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  
                  {/* Architecture Node Flow Diagram */}
                  <div className="space-y-2 relative">
                    {systemNodes.map((node) => {
                      const isSelected = selectedNode === node.id;
                      const IconComponent = node.icon;

                      return (
                        <button
                          key={node.id}
                          type="button"
                          id={`arch-node-${node.id}`}
                          onClick={() => setSelectedNode(node.id)}
                          className={`w-full text-left flex items-center justify-between p-2.5 rounded-xl border transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#141824] border-cyan-500/50 shadow-md'
                              : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.12]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`p-1.5 rounded-lg bg-black/40 border border-white/[0.08] ${isSelected ? 'text-cyan-400 border-cyan-500/30' : 'text-zinc-400'}`}>
                              <IconComponent className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-semibold text-white tracking-tight">
                                  {node.title}
                                </span>
                                <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-white/[0.05] text-zinc-300">
                                  {node.badge}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono text-zinc-400 block truncate">
                                {node.tech}
                              </span>
                            </div>
                          </div>

                          <div className="text-right pl-2 shrink-0">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 border border-white/[0.08] text-cyan-300">
                              {node.metric}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Node Deep-Dive Inspector Panel */}
                  <div 
                    id="arch-inspector-box"
                    className="p-3.5 rounded-xl bg-black/60 border border-white/[0.08] text-xs font-mono"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5 text-cyan-400 font-semibold text-xs">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>LAYER: {activeNodeData.title.toUpperCase()}</span>
                      </div>
                      <span className="text-[10px] text-zinc-400">Layer {systemNodes.findIndex(n => n.id === activeNodeData.id) + 1} of 5</span>
                    </div>
                    <p className="text-zinc-300 text-[11px] font-sans leading-relaxed mb-2">
                      {activeNodeData.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-2 border-t border-white/[0.06]">
                      <span>Runtime: Python 3.11 / Node.js</span>
                      <span className="text-emerald-400">API Contract: OpenAPI</span>
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
