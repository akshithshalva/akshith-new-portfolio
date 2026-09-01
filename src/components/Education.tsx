import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  CheckCircle2 
} from 'lucide-react';

export const Education: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section 
      id="education" 
      className="py-20 lg:py-28 bg-[#090a10] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>05 / ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Computer Science &amp; Engineering (AIML) Education
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            Strong foundations in Data Structures &amp; Algorithms, Database Management Systems, and Machine Learning.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              id={`education-card-${index}`}
              className="p-6 rounded-2xl bg-[#0c0e15] border border-white/[0.07] hover:border-cyan-500/30 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
            >
              <div>
                {/* Degree & Institution */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold font-mono text-cyan-300">
                      {edu.grade}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-300 block">
                      {edu.gradeLabel}
                    </span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-1">
                  {edu.degree}
                </h3>

                <p className="text-xs sm:text-sm text-cyan-400/90 font-medium mb-3">
                  {edu.institution}
                </p>

                <div className="flex items-center gap-3 text-xs font-mono text-zinc-400 mb-4 pb-3 border-b border-white/[0.06]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-zinc-500" />
                    {edu.period}
                  </span>
                  {edu.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-500" />
                      {edu.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Coursework Tags */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                    Key Coursework / Focus
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {edu.coursework.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-400 border border-white/[0.05]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
