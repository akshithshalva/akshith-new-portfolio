import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { AkshithAvatar } from './AkshithAvatar';
import { 
  Menu, 
  X, 
  Terminal, 
  FileText, 
  Mail, 
  Sparkles,
  ChevronRight,
  Bot
} from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenAskAkshith: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeSection, 
  onOpenResume, 
  onOpenContact,
  onOpenAskAkshith
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#07080c]/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/40 py-3.5' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo and Status Indicator */}
          <div className="flex items-center gap-4">
            <a 
              href="#home"
              id="navbar-brand-logo"
              className="group flex items-center gap-2.5 text-white focus:outline-none cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
            >
              <AkshithAvatar
                size="sm"
                showGlow={false}
                bordered={true}
                className="w-8 h-8"
              />
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  AKSHITH<span className="text-cyan-400">.</span>
                </span>
                <span className="text-[10px] font-mono text-zinc-400 leading-none">
                  AI / Backend Dev
                </span>
              </div>
            </a>

            {/* Availability Badge (Desktop) */}
            <div 
              id="navbar-status-pill"
              className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/25 text-emerald-400 text-xs font-mono"
              title={portfolioData.personal.statusDetail}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-medium tracking-tight">Available for hire</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#10121a]/80 p-1.5 rounded-full border border-white/[0.06] backdrop-blur-md shadow-inner">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.name}
                  id={`nav-link-${sectionId}`}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'text-white bg-white/[0.1] shadow-sm' 
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              id="nav-btn-ask-ai"
              onClick={onOpenAskAkshith}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-950/80 border border-cyan-500/30 rounded-lg transition-all cursor-pointer group"
            >
              <Bot className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Ask AI</span>
            </button>

            <button
              id="nav-btn-resume"
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Resume</span>
            </button>

            <button
              id="nav-btn-contact"
              onClick={() => handleNavClick('#contact')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-zinc-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg shadow-sm shadow-cyan-500/20 font-bold transition-all cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenAskAkshith}
              className="p-2 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center gap-1"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span>Ask AI</span>
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer"
          className="md:hidden mt-2 mx-4 p-4 rounded-2xl bg-[#0e1017] border border-white/[0.1] shadow-2xl shadow-black/80 flex flex-col gap-3 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {/* Status Badge in mobile */}
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for opportunities</span>
            </div>
            <span className="text-[11px] text-zinc-400 font-mono">Hyderabad, IN</span>
          </div>

          {/* Mobile Links */}
          <div className="grid grid-cols-2 gap-1 py-1">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.name}
                  id={`mobile-nav-${sectionId}`}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center justify-between px-3 py-2 text-xs font-medium rounded-lg text-left transition-colors cursor-pointer ${
                    isActive 
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                      : 'text-zinc-300 hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />}
                </button>
              );
            })}
          </div>

          {/* Mobile Action Buttons */}
          <div className="pt-2 border-t border-white/[0.06] flex gap-2">
            <button
              id="mobile-nav-resume"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-900 border border-white/[0.08] hover:bg-zinc-800"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Resume</span>
            </button>
            <button
              id="mobile-nav-contact"
              onClick={() => handleNavClick('#contact')}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
