import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Terminal,
  Cpu,
  Workflow,
} from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function ProjectModal({ project, onClose }) {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentPill = terminalMode
    ? 'bg-emerald-400 text-[#080B14]'
    : 'bg-[#24D6C4] text-[#080B14]';
  const accentDot = terminalMode ? 'bg-emerald-400' : 'bg-[#24D6C4]';
  const accentBorderHover = terminalMode
    ? 'hover:border-emerald-400/40'
    : 'hover:border-[#24D6C4]/40';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy || {
    overview: project.description || '',
    theProblem: 'Details coming soon.',
    theSolution: 'Details coming soon.',
    myContribution: [],
    technologies: project.tags || [],
    architecture: [],
    keyFeatures: [],
    challenges: '',
    result: '',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-[#060810]/85 backdrop-blur-md animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Case Study`}
        className="relative w-full max-w-4xl bg-[#080B14] border border-[#1B2636] rounded-3xl shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col text-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1B2636] bg-[#0B101D] sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span
              className={`text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full font-semibold ${accentPill}`}
            >
              Case Study
            </span>
            <span className={`text-xs font-mono hidden sm:inline ${accentText}`}>
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 sm:px-10 py-8 space-y-10 text-slate-300">
          {/* Hero Banner */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                {project.title}
              </h2>
              <p className={`font-mono text-sm sm:text-base ${accentText}`}>
                {project.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-mono text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 ${accentBorderHover} transition-all`}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold ${accentPill} hover:opacity-90 transition-all`}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          </div>

          {/* Project Image Showcase */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 max-h-72 bg-[#050713]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Overview */}
          <div className="space-y-2.5">
            <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${accentText}`}>
              <Terminal className="w-4 h-4" />
              <span>01 / System Overview</span>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-rose-400 uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {caseStudy.theProblem}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>The Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {caseStudy.theSolution}
              </p>
            </div>
          </div>

          {/* Personal Contribution */}
          <div className="space-y-4 p-6 sm:p-7 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono text-white uppercase tracking-wider">
              <Cpu className={`w-4 h-4 ${accentText}`} />
              <span>What I Personally Built</span>
            </div>
            <ul className="space-y-2.5">
              {caseStudy.myContribution.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <span className={`w-1.5 h-1.5 rounded-full ${accentDot} mt-2 shrink-0`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* System Architecture */}
          {caseStudy.architecture && (
            <div className="space-y-4">
              <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${accentText}`}>
                <Workflow className="w-4 h-4" />
                <span>System Architecture Flow</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {caseStudy.architecture.map((arch, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between"
                  >
                    <div className="text-xs font-mono text-white font-semibold mb-1">
                      {idx + 1}. {arch.label}
                    </div>
                    <div className="text-xs text-slate-400 leading-relaxed">
                      {arch.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features & Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="text-xs font-mono text-white uppercase tracking-wider">
                Key Features
              </div>
              <ul className="space-y-2">
                {caseStudy.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <span className={accentText}>▹</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono text-white uppercase tracking-wider">
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-white/[0.03] text-slate-200 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Challenges & Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2 p-5 rounded-2xl bg-amber-950/20 border border-amber-500/20">
              <div className="text-xs font-mono uppercase text-amber-400 tracking-wider">
                Technical Challenges
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {caseStudy.challenges}
              </p>
            </div>

            <div className="space-y-2 p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/20">
              <div className="text-xs font-mono uppercase text-emerald-400 tracking-wider">
                Result &amp; Measurable Impact
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {caseStudy.result}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-[#050713]">
          <button
            onClick={onClose}
            className="text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            ← Close Case Study
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`text-xs font-mono ${accentText} hover:opacity-80 flex items-center gap-1.5 transition-opacity`}
            >
              <span>View Source on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
