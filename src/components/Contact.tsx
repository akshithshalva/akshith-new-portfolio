import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  AlertCircle, 
  Terminal,
  ExternalLink,
  MessageSquareCode
} from 'lucide-react';

export const Contact: React.FC = () => {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Engineering Opportunity',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleOpenGmail = (e?: React.MouseEvent, subject = '', body = '') => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const params = new URLSearchParams();
    params.set('view', 'cm');
    params.set('fs', '1');
    params.set('to', personal.email);
    if (subject) params.set('su', subject);
    if (body) params.set('body', body);
    const gmailUrl = `https://mail.google.com/mail/?${params.toString()}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email format';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#22d3ee', '#38bdf8', '#34d399']
        });
      } catch (err) {
        // Safe fallback
      }
    }, 500);
  };

  return (
    <section 
      id="contact" 
      className="py-20 lg:py-28 bg-[#07080d] border-b border-white/[0.05] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>07 / GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let's build something useful.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3 max-w-2xl">
            Whether you are discussing an AI/ML engineering role, backend microservices opportunity, or a collaborative software project — my inbox is open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Details & Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Email Card */}
            <div className="p-6 rounded-2xl bg-[#0c0e15] border border-white/[0.08] hover:border-cyan-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                      Direct Email
                    </span>
                    <a 
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleOpenGmail(e)}
                      className="text-sm sm:text-base font-bold text-white hover:text-cyan-300 transition-colors"
                      title="Compose on Gmail Web"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                <button
                  id="btn-copy-email"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Direct 1-Click Connect Actions */}
              <div className="pt-2 flex items-center gap-2">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleOpenGmail(e)}
                  className="flex-1 py-2 px-3 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/40 text-red-300 text-xs font-mono font-medium text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  title="Open Gmail compose in a new browser tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Gmail (Web)</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="py-2 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 text-xs font-mono font-medium text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
                </button>
              </div>

              {copiedEmail && (
                <span className="text-[11px] font-mono text-emerald-400 block text-right pt-2 animate-in fade-in">
                  ✓ Copied to clipboard
                </span>
              )}
            </div>

            {/* Direct Phone Card */}
            <div className="p-6 rounded-2xl bg-[#0c0e15] border border-white/[0.08] hover:border-cyan-500/30 transition-all">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                      Phone / WhatsApp
                    </span>
                    <a 
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-bold text-white hover:text-emerald-300 transition-colors"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <button
                  id="btn-copy-phone"
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copiedPhone && (
                <span className="text-[11px] font-mono text-emerald-400 block text-right animate-in fade-in">
                  ✓ Copied to clipboard
                </span>
              )}
            </div>

            {/* Social & Professional Links */}
            <div className="p-6 rounded-2xl bg-[#0c0e15] border border-white/[0.08]">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-4">
                Professional Networks &amp; Coding Profiles
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-cyan-500/10 border border-white/[0.06] hover:border-cyan-500/30 text-xs font-mono text-zinc-300 hover:text-cyan-300 transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                    <span>LinkedIn</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-400" />
                </a>

                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-cyan-500/10 border border-white/[0.06] hover:border-cyan-500/30 text-xs font-mono text-zinc-300 hover:text-cyan-300 transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GitHub</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-400" />
                </a>

                {personal.leetcode && (
                  <a
                    href={personal.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-amber-500/10 border border-white/[0.06] hover:border-amber-500/30 text-xs font-mono text-zinc-300 hover:text-amber-300 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded flex items-center justify-center bg-amber-500/20 text-amber-400 font-bold text-[10px]">LC</span>
                      <span>LeetCode</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-amber-400" />
                  </a>
                )}

                {personal.geeksforgeeks && (
                  <a
                    href={personal.geeksforgeeks}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-emerald-500/10 border border-white/[0.06] hover:border-emerald-500/30 text-xs font-mono text-zinc-300 hover:text-emerald-300 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded flex items-center justify-center bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">GFG</span>
                      <span>GeeksforGeeks</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400" />
                  </a>
                )}
              </div>
            </div>

            {/* Location & Status Pill */}
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                {personal.location}
              </span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Open to AI/ML &amp; Backend Opportunities
              </span>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div 
              id="contact-form-container"
              className="p-6 sm:p-8 rounded-2xl bg-[#0c0e15] border border-white/[0.1] shadow-2xl shadow-black relative"
            >
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Prepared!</h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Choose how you would like to send your message:
                  </p>
                  
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}&su=${encodeURIComponent(formData.topic + ' from ' + formData.name)}&body=${encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleOpenGmail(e, `${formData.topic} from ${formData.name}`, `${formData.message}\n\nSender Email: ${formData.email}`)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/40 font-bold text-xs transition-colors cursor-pointer shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Send via Gmail (Web)</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const textToCopy = `To: ${personal.email}\nSubject: ${formData.topic}: Message from ${formData.name}\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`;
                        navigator.clipboard.writeText(textToCopy);
                        setCopiedEmail(true);
                        setTimeout(() => setCopiedEmail(false), 3000);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 border border-white/[0.1] font-bold text-xs transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copiedEmail ? 'Draft Copied!' : 'Copy Drafted Message'}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({ name: '', email: '', topic: 'Engineering Opportunity', message: '' });
                    }}
                    className="text-xs font-mono text-zinc-500 hover:text-zinc-300 underline block mx-auto pt-4"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Your Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Miller"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-black/40 border text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 transition-all ${
                          errors.name 
                            ? 'border-red-500/50 focus:ring-red-400' 
                            : 'border-white/[0.08] focus:border-cyan-400/50 focus:ring-cyan-400/30'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-[11px] text-red-400 mt-1 block">{errors.name}</span>
                      )}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-black/40 border text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 transition-all ${
                          errors.email 
                            ? 'border-red-500/50 focus:ring-red-400' 
                            : 'border-white/[0.08] focus:border-cyan-400/50 focus:ring-cyan-400/30'
                        }`}
                      />
                      {errors.email && (
                        <span className="text-[11px] text-red-400 mt-1 block">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  {/* Topic Select */}
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Subject / Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#10121a] border border-white/[0.08] text-xs text-white focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30"
                    >
                      <option value="Engineering Opportunity">AI / ML / Backend Engineering Opportunity</option>
                      <option value="Internship / Co-op">Internship / Co-op Discussion</option>
                      <option value="Project Collaboration">Open Source / Project Collaboration</option>
                      <option value="Technical Consultation">Technical Query / System Architecture</option>
                    </select>
                  </div>

                  {/* Message Area */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Shalva, I came across your portfolio and wanted to discuss..."
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-black/40 border text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 transition-all resize-none ${
                        errors.message 
                          ? 'border-red-500/50 focus:ring-red-400' 
                          : 'border-white/[0.08] focus:border-cyan-400/50 focus:ring-cyan-400/30'
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[11px] text-red-400 mt-1 block">{errors.message}</span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="btn-submit-contact"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:bg-cyan-600 text-zinc-950 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full"></span>
                        <span>Formatting Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] font-mono text-zinc-300 text-center pt-2">
                    Direct communication with Shalva Akshith (shalvaakshith@gmail.com)
                  </p>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
