import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Award, 
  CheckCircle2, 
  Calendar, 
  Building2, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';

export const Certifications: React.FC = () => {
  const { certifications } = portfolioData;

  return (
    <section 
      id="certifications" 
      className="py-20 lg:py-28 bg-[#07080d] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>06 / CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Certifications &amp; Accreditations
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            Applied training in Data Analytics, Full-Stack AI Development, and Machine Learning.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              id={`certification-card-${cert.id}`}
              className="p-6 rounded-2xl bg-[#0c0e15] border border-white/[0.07] hover:border-cyan-500/30 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
            >
              <div>
                {/* Top Badge & Year */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-cyan-950/60 border border-cyan-500/25 text-cyan-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                    {cert.badgeLabel || 'Certificate'}
                  </span>

                  <span className="text-xs font-mono text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    {cert.year}
                  </span>
                </div>

                {/* Title & Organization */}
                <h3 className="text-lg font-bold text-white tracking-tight mb-1">
                  {cert.title}
                </h3>

                <p className="text-xs sm:text-sm text-cyan-400/90 font-medium mb-3 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                  {cert.organization}
                </p>

                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  {cert.description}
                </p>
              </div>

              {/* Skills Covered & Credential Verification */}
              <div className="pt-3 border-t border-white/[0.06] flex flex-col gap-3">
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Competencies Covered
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-300 border border-white/[0.06]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {cert.credentialUrl && (
                  <div className="pt-1 flex items-center justify-between">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/30 hover:border-cyan-400/60 text-cyan-300 hover:text-cyan-200 text-xs font-mono transition-all group cursor-pointer"
                      title={`View ${cert.title} certificate documents`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                      <span>View Certificate Repository</span>
                      <ExternalLink className="w-3 h-3 text-cyan-400" />
                    </a>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Documented</span>
                    </span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
