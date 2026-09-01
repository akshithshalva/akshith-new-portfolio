import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { GitHubActivity } from './components/GitHubActivity';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AskAkshithModal } from './components/AskAkshithModal';
import { Bot } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isAskAiOpen, setIsAskAiOpen] = useState<boolean>(false);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: -500, y: -500 });

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'];
    
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Subtle mouse spotlight on desktop
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleOpenContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#07080c] text-[#e2e8f0] font-sans selection:bg-cyan-500/20 selection:text-cyan-200">
      
      {/* Subtle Desktop Spotlight Follower */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 211, 238, 0.035), transparent 80%)`
        }}
      />

      {/* Sticky Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
        onOpenAskAkshith={() => setIsAskAiOpen(true)}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={handleOpenContact}
          onOpenAskAkshith={() => setIsAskAiOpen(true)}
        />
        
        <About />
        
        <Skills />
        
        <Experience />
        
        <Projects />
        
        <Education />
        
        <Certifications />
        
        <GitHubActivity />
        
        <Contact />
      </main>

      {/* Floating Grounded AI Assistant Trigger Button (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          id="btn-floating-ask-akshith"
          onClick={() => setIsAskAiOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#10131e] hover:bg-[#161a28] text-cyan-300 border border-cyan-500/40 shadow-xl shadow-cyan-950/40 hover:scale-105 transition-all duration-200 cursor-pointer group"
          title="Ask Akshith AI Assistant"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute"></span>
            <Bot className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
          </div>
          <span className="text-xs font-bold font-mono tracking-tight hidden sm:inline">
            Ask Akshith AI
          </span>
        </button>
      </div>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer / Print Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Grounded RAG Assistant Modal */}
      <AskAkshithModal
        isOpen={isAskAiOpen}
        onClose={() => setIsAskAiOpen(false)}
      />

    </div>
  );
}
