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
  Sparkles
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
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

  const { caseStudy } = project;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-palette-navy/80 backdrop-blur-sm animate-fade-in">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div 
        className="relative w-full max-w-4xl bg-white border border-palette-border rounded-3xl shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-palette-border bg-palette-canvas sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-palette-navy text-white font-bold">
              Case Study
            </span>
            <span className="text-xs text-palette-text-muted font-mono hidden sm:inline">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-palette-navy hover:bg-slate-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 sm:px-10 py-8 space-y-10 text-palette-text-body">
          
          {/* Hero Banner */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-palette-navy tracking-tight">
                {project.title}
              </h2>
              <p className="text-base sm:text-lg text-palette-teal font-semibold">
                {project.subtitle}
              </p>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold text-white bg-palette-navy hover:bg-palette-indigo transition-all shadow-sm"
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
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold text-white bg-palette-teal hover:bg-palette-teal-light transition-all shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          </div>

          {/* Project Image Showcase */}
          <div className="relative rounded-2xl overflow-hidden border border-palette-border shadow-lg max-h-72">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Overview */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-palette-teal uppercase tracking-wider font-bold">
              <Terminal className="w-4 h-4" />
              <span>01 / System Overview</span>
            </div>
            <p className="text-sm sm:text-base text-palette-text-body leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-rose-50/60 border border-rose-100 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-rose-600 font-bold uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {caseStudy.theProblem}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-teal-50/60 border border-teal-100 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-teal-700 font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>The Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {caseStudy.theSolution}
              </p>
            </div>
          </div>

          {/* Personal Contribution */}
          <div className="space-y-4 p-6 sm:p-7 rounded-2xl bg-palette-canvas border border-palette-border">
            <div className="flex items-center gap-2 text-xs font-mono text-palette-navy uppercase tracking-wider font-bold">
              <Cpu className="w-4 h-4 text-palette-teal" />
              <span>What I Personally Built</span>
            </div>
            <ul className="space-y-2.5">
              {caseStudy.myContribution.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-palette-text-body">
                  <span className="w-2 h-2 rounded-full bg-palette-teal mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* System Architecture */}
          {caseStudy.architecture && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-palette-teal uppercase tracking-wider font-bold">
                <Workflow className="w-4 h-4" />
                <span>System Architecture Flow</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {caseStudy.architecture.map((arch, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-palette-border shadow-sm flex flex-col justify-between">
                    <div className="text-xs font-mono text-palette-navy font-bold mb-1">
                      {idx + 1}. {arch.label}
                    </div>
                    <div className="text-xs text-palette-text-muted leading-relaxed">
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
              <div className="text-xs font-mono text-palette-navy uppercase tracking-wider font-bold">
                Key Features
              </div>
              <ul className="space-y-2">
                {caseStudy.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-palette-text-body">
                    <span className="text-palette-teal">▹</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono text-palette-navy uppercase tracking-wider font-bold">
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-palette-canvas text-palette-navy border border-palette-border font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Challenges & Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2 p-5 rounded-2xl bg-amber-50/50 border border-amber-200/60">
              <div className="text-xs font-mono uppercase text-amber-800 tracking-wider font-bold">
                Technical Challenges
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {caseStudy.challenges}
              </p>
            </div>

            <div className="space-y-2 p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/60">
              <div className="text-xs font-mono uppercase text-emerald-800 tracking-wider font-bold">
                Result & Measurable Impact
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {caseStudy.result}
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-palette-border bg-palette-canvas">
          <button
            onClick={onClose}
            className="text-xs sm:text-sm font-bold text-palette-navy hover:text-palette-teal transition-colors"
          >
            ← Close Case Study
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs sm:text-sm font-semibold text-palette-navy hover:text-palette-teal flex items-center gap-1.5 transition-colors"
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
