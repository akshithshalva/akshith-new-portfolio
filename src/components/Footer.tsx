import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  ArrowUp, 
  Github, 
  Linkedin, 
  Mail, 
  Terminal, 
  ShieldCheck, 
  Heart 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#05060a] border-t border-white/[0.06] py-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-bold text-xs">
                <span>SA</span>
              </div>
              <span className="font-bold text-base text-white tracking-tight">
                SHALVA AKSHITH<span className="text-cyan-400">.</span>
              </span>
            </div>
            <p className="text-xs text-zinc-300 font-mono">
              AI/ML Engineer · Backend Developer · Full-Stack Developer
            </p>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-mono text-zinc-400">
            <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#education" className="hover:text-cyan-400 transition-colors">Education</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            {personal.leetcode && (
              <a
                href={personal.leetcode}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] hover:bg-amber-500/10 text-zinc-400 hover:text-amber-400 border border-transparent hover:border-amber-500/30 transition-colors font-mono font-bold text-xs"
                aria-label="LeetCode"
                title="LeetCode Profile"
              >
                <span>LC</span>
              </a>
            )}
            {personal.geeksforgeeks && (
              <a
                href={personal.geeksforgeeks}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] hover:bg-emerald-500/10 text-zinc-400 hover:text-emerald-400 border border-transparent hover:border-emerald-500/30 transition-colors font-mono font-bold text-xs"
                aria-label="GeeksforGeeks"
                title="GeeksforGeeks Profile"
              >
                <span>GFG</span>
              </a>
            )}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white transition-colors"
              aria-label="Gmail Web"
              title="Compose on Gmail Web"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              id="btn-back-to-top"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-900/60 transition-colors ml-2 cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Credits & Verification statement */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-[11px] font-mono text-zinc-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Portfolio of Shalva Akshith · Hyderabad, Telangana, India</span>
          </div>

          <div>
            <span>© {new Date().getFullYear()} Shalva Akshith. All rights reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
