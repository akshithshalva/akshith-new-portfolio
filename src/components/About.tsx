import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { AkshithAvatar } from './AkshithAvatar';
import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  CheckCircle, 
  Code, 
  Server, 
  Cpu, 
  Database, 
  Layout, 
  ExternalLink,
  ShieldCheck,
  Terminal,
  Sparkles
} from 'lucide-react';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'backend' | 'ai' | 'databases'>('overview');
  const { personal, engineeringProfile } = portfolioData;

  return (
    <section 
      id="about" 
      className="py-20 lg:py-28 bg-[#090a10] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>01 / ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering Systems with Purpose &amp; Rigor
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            A developer who bridges applied machine learning with scalable backend engineering and structured retrieval systems.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Personal Story & Technical Philosophy */}
          <div className="lg:col-span-6 space-y-6 text-zinc-300 leading-relaxed text-sm sm:text-base">
            
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0c0e17] border border-white/[0.08] backdrop-blur-md shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-3.5 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Background &amp; Focus</span>
              </h3>
              <p className="mb-4 text-zinc-300 leading-relaxed">
                {personal.bio}
              </p>
              <div className="space-y-3 text-sm text-zinc-400">
                {personal.extendedBio.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Core Pillars / Focus Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0e17] border border-cyan-500/20 hover:border-cyan-500/40 transition-colors shadow-sm">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-1.5">
                  <Cpu className="w-4 h-4" />
                  <span>AI &amp; LLM Engineering</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  RAG pipelines, Graph RAG with Neo4j, LLM explainability, and semantic vector indexing with FAISS.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0e17] border border-teal-500/20 hover:border-teal-500/40 transition-colors shadow-sm">
                <div className="flex items-center gap-2 text-teal-400 font-semibold text-sm mb-1.5">
                  <Server className="w-4 h-4" />
                  <span>Backend &amp; API Design</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Asynchronous FastAPI endpoints, Django architectures, relational modeling, and Docker microservices.
                </p>
              </div>
            </div>

            {/* Engineering Values Checklist */}
            <div className="p-5 rounded-2xl bg-[#0c0e17] border border-white/[0.06]">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block mb-3">
                Engineering Values
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-zinc-300 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Reliable, Typed API Contracts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Citation-Grounded RAG</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Clean Data Structures &amp; DBMS</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Robust Error Handling &amp; Validation</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Interactive Engineering Profile Card */}
          <div className="lg:col-span-6">
            <div 
              id="engineering-profile-card"
              className="rounded-2xl bg-[#0e111a] border border-white/[0.1] p-6 shadow-2xl shadow-black/80 relative overflow-hidden"
            >
              {/* Card Top Banner / Avatar */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-white/[0.08]">
                
                {/* Real Developer Photo with Ambient Glow & Active Indicator */}
                <div className="shrink-0">
                  <AkshithAvatar
                    size="lg"
                    showStatus={true}
                    showGlow={true}
                    bordered={true}
                  />
                </div>

                {/* Bio Summary in Profile Card */}
                <div className="flex flex-col text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {personal.name}
                    </h3>
                  </div>
                  
                  <span className="text-xs font-mono text-cyan-400 mb-2">
                    {engineeringProfile.primaryFocus}
                  </span>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-1 gap-x-3 text-xs text-zinc-400 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-500" />
                      {personal.location}
                    </span>
                    <span className="text-zinc-600">·</span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      Open for Opportunities
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Tabs for Profile Card */}
              <div className="py-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/[0.06]">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                      activeTab === 'overview'
                        ? 'bg-white/[0.1] text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Core Stack
                  </button>
                  <button
                    onClick={() => setActiveTab('backend')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                      activeTab === 'backend'
                        ? 'bg-white/[0.1] text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Backend &amp; API
                  </button>
                  <button
                    onClick={() => setActiveTab('ai')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                      activeTab === 'ai'
                        ? 'bg-white/[0.1] text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    AI &amp; RAG
                  </button>
                  <button
                    onClick={() => setActiveTab('databases')}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                      activeTab === 'databases'
                        ? 'bg-white/[0.1] text-white shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Databases
                  </button>
                </div>
              </div>

              {/* Tab Contents */}
              <div className="pt-4 min-h-[220px]">
                {activeTab === 'overview' && (
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                        Primary Technologies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {engineeringProfile.coreStack.map((tech) => (
                          <span 
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                        Languages &amp; Fundamentals
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {engineeringProfile.languages.map((lang) => (
                          <span 
                            key={lang}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300 text-xs font-mono"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                        Key Specializations
                      </span>
                      <ul className="space-y-1.5 text-xs text-zinc-300">
                        {engineeringProfile.specializations.slice(0, 3).map((spec, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-cyan-400"></span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'backend' && (
                  <div className="space-y-3 text-xs">
                    <span className="font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                      Backend &amp; API Stack
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06]">
                        <span className="text-cyan-400 font-bold block mb-1">FastAPI</span>
                        <span className="text-zinc-400 text-[11px]">
                          Asynchronous endpoints, dependency injection, Pydantic data schemas, and scalable microservices.
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06]">
                        <span className="text-emerald-400 font-bold block mb-1">Django</span>
                        <span className="text-zinc-400 text-[11px]">
                          Modular MVC architecture, robust ORM, transactional concurrency management, and admin workflows.
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06]">
                        <span className="text-teal-400 font-bold block mb-1">REST APIs &amp; Docker</span>
                        <span className="text-zinc-400 text-[11px]">
                          Clean stateless endpoint design, error schema standardization, and containerized microservice packaging.
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'ai' && (
                  <div className="space-y-3 text-xs">
                    <span className="font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                      AI / Machine Learning Stack
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {engineeringProfile.aiMl.map((item) => (
                        <div key={item} className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06]">
                          <span className="text-cyan-300 font-semibold block text-xs mb-0.5">{item}</span>
                          <span className="text-zinc-500 text-[10px] font-mono">Hands-On Applied</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'databases' && (
                  <div className="space-y-3 text-xs">
                    <span className="font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                      Applied Database Technologies
                    </span>
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-between">
                        <div>
                          <span className="text-amber-400 font-bold block text-xs">MySQL</span>
                          <span className="text-zinc-400 text-[11px]">Relational modeling, ACID transactions, 3NF normalization</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">RDBMS</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-between">
                        <div>
                          <span className="text-cyan-400 font-bold block text-xs">Neo4j</span>
                          <span className="text-zinc-400 text-[11px]">Graph database, Cypher query language, Graph RAG entity nodes</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">Graph DB</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-between">
                        <div>
                          <span className="text-blue-400 font-bold block text-xs">FAISS / Vector Index</span>
                          <span className="text-zinc-400 text-[11px]">Dense vector embeddings, semantic similarity index</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">Vector DB</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Footer info */}
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="text-zinc-400">Specialization: CSE (Artificial Intelligence &amp; Machine Learning)</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  CSE (Artificial Intelligence &amp; Machine Learning)
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
