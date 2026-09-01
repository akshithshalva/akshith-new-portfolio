import React, { useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { AkshithAvatar } from './AkshithAvatar';
import { 
  X, 
  Download, 
  Printer, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Github, 
  Linkedin,
  FileText,
  CheckCircle2,
  Building2,
  Calendar,
  GraduationCap
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { personal, engineeringProfile, experiences, projects, education, certifications } = portfolioData;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      id="resume-viewer-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-2xl bg-[#0e1017] border border-white/[0.12] shadow-2xl shadow-black p-6 sm:p-10 text-left my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls Bar */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs">
            <FileText className="w-4 h-4" />
            <span id="modal-resume-title">RESUME / CURRICULUM VITAE</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-zinc-300 hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              id="btn-close-resume-modal"
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div id="printable-resume" className="space-y-7 text-zinc-200">
          
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="text-center sm:text-left">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1.5">
                {personal.name}
              </h1>
              <p className="text-sm font-medium text-cyan-400 mb-3">
                {personal.headline}
              </p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-1 gap-x-4 text-xs font-mono text-zinc-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-zinc-500" />
                  {personal.location}
                </span>
                <span className="text-zinc-600">|</span>
                <span className="flex items-center gap-1 text-zinc-300">
                  <Phone className="w-3 h-3 text-zinc-500" />
                  {personal.phone}
                </span>
                <span className="text-zinc-600">|</span>
                <a 
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 text-cyan-300 hover:underline"
                  title="Compose on Gmail Web"
                >
                  <Mail className="w-3 h-3 text-zinc-500" />
                  {personal.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs font-mono text-zinc-400 mt-2">
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400 hover:underline">
                  LinkedIn
                </a>
                <span className="text-zinc-600">•</span>
                <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400 hover:underline">
                  GitHub
                </a>
                {personal.leetcode && (
                  <>
                    <span className="text-zinc-600">•</span>
                    <a href={personal.leetcode} target="_blank" rel="noreferrer" className="hover:text-amber-400 hover:underline">
                      LeetCode
                    </a>
                  </>
                )}
                {personal.geeksforgeeks && (
                  <>
                    <span className="text-zinc-600">•</span>
                    <a href={personal.geeksforgeeks} target="_blank" rel="noreferrer" className="hover:text-emerald-400 hover:underline">
                      GeeksforGeeks
                    </a>
                  </>
                )}
              </div>
            </div>

            <div className="shrink-0 hidden sm:block">
              <AkshithAvatar
                size="lg"
                showGlow={false}
                showStatus={false}
                bordered={true}
              />
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 pb-1 mb-2.5 border-b border-cyan-500/20 font-bold">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {personal.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 pb-1 mb-2.5 border-b border-cyan-500/20 font-bold">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">Backend Technologies:</span>
                <span className="text-zinc-300">{engineeringProfile.backend.join(', ')}.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">AI / Machine Learning:</span>
                <span className="text-zinc-300">{engineeringProfile.aiMl.join(', ')}.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">LLM Tools:</span>
                <span className="text-zinc-300">LangChain, FAISS, Prompt Engineering.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">Frontend:</span>
                <span className="text-zinc-300">{engineeringProfile.frontend.join(', ')}.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">Databases:</span>
                <span className="text-zinc-300">{engineeringProfile.databases.join(', ')}.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">Cloud &amp; DevOps:</span>
                <span className="text-zinc-300">{engineeringProfile.cloudDevOps.join(', ')}.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-semibold text-white sm:w-48 shrink-0 font-mono">Core Concepts:</span>
                <span className="text-zinc-300">Data Structures &amp; Algorithms, Database Management Systems (DBMS).</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 pb-1 mb-3.5 border-b border-cyan-500/20 font-bold">
              Internship Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="text-xs sm:text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                    <div>
                      <span className="font-bold text-white text-sm">{exp.role}</span>
                      <span className="text-zinc-500 mx-1.5">—</span>
                      <span className="font-semibold text-cyan-300">{exp.company}</span>
                    </div>
                    <span className="font-mono text-zinc-400 text-xs">{exp.period}</span>
                  </div>

                  <div className="text-[11px] font-mono text-zinc-400 mb-2">
                    Core Stack: ({exp.technologies.join(', ')})
                  </div>

                  {exp.companyProjects && exp.companyProjects.length > 0 ? (
                    <div className="space-y-3 mt-3 pl-2 border-l-2 border-cyan-500/30">
                      {exp.companyProjects.map((p) => (
                        <div key={p.id} className="text-xs space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-1">
                            <span className="font-semibold text-zinc-100">
                              {p.projectNumber}: {p.title}
                            </span>
                            <span className="text-[10px] font-mono text-cyan-300">
                              ({p.technologies.slice(0, 4).join(', ')})
                            </span>
                          </div>
                          <ul className="space-y-0.5 pl-4 list-disc text-zinc-300 text-[11px]">
                            {p.responsibilities.map((resp, i) => (
                              <li key={i} className="leading-relaxed">{resp}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-1 pl-4 list-disc text-zinc-300 text-xs">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} className="leading-relaxed">{resp}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Personal Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-emerald-400 pb-1 mb-3.5 border-b border-emerald-500/20 font-bold">
              Personal Engineered Projects
            </h2>
            <div className="space-y-4">
              {projects.filter(p => p.projectType === 'personal').map((proj) => (
                <div key={proj.id} className="text-xs sm:text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <span className="font-bold text-white text-sm">{proj.title}</span>
                    <span className="font-mono text-emerald-400 text-[11px]">{proj.technologies.slice(0, 4).join(', ')}</span>
                  </div>
                  <p className="text-xs text-zinc-400 mb-1.5 leading-relaxed">
                    {proj.shortDescription}
                  </p>
                  <ul className="space-y-1 pl-4 list-disc text-zinc-300 text-xs">
                    {proj.resultsAndMetrics.slice(0, 2).map((metric, i) => (
                      <li key={i} className="leading-relaxed">{metric}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 pb-1 mb-2.5 border-b border-cyan-500/20 font-bold">
              Education
            </h2>
            <div className="space-y-2 text-xs">
              {education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <span className="font-bold text-white">{edu.degree}</span>
                    <span className="text-zinc-500 mx-1.5">—</span>
                    <span className="text-zinc-300">{edu.institution}</span>
                    <span className="text-cyan-400 ml-2 font-mono">({edu.gradeLabel}: {edu.grade})</span>
                  </div>
                  <span className="font-mono text-zinc-400">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 pb-1 mb-2 border-b border-cyan-500/20 font-bold">
              Certifications
            </h2>
            <ul className="space-y-1 text-xs text-zinc-300 pl-4 list-disc">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <strong className="text-white">{cert.title}</strong> — {cert.organization} ({cert.year})
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
