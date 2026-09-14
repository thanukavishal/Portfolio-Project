import React, { useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  AlertCircle, 
  TrendingUp, 
  Terminal, 
  Cpu, 
  Workflow
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  // Close modal on ESC key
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-fade-in">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div 
        className="relative w-full max-w-4xl bg-[#0e1626] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80 sticky top-0 z-20 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-semibold">
              Case Study
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-8 space-y-10 text-slate-200">
          
          {/* Hero Banner inside modal */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-lg text-cyan-300 font-medium">
              {project.tagline}
            </p>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 transition-all shadow-sm"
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo / Preview</span>
                </a>
              )}
            </div>
          </div>

          {/* Project Image Showcase */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 shadow-xl max-h-72">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1626] via-transparent to-transparent opacity-60" />
          </div>

          {/* Overview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-mono text-cyan-400 uppercase tracking-wider font-semibold">
              <Terminal className="w-4 h-4" />
              <span>01 / Overview</span>
            </div>
            <p className="text-base text-slate-300 leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Problem */}
            <div className="p-5 rounded-xl bg-red-950/20 border border-red-900/30 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-mono text-rose-400 font-semibold uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {caseStudy.theProblem}
              </p>
            </div>

            {/* The Solution */}
            <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>The Solution</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {caseStudy.theSolution}
              </p>
            </div>
          </div>

          {/* Personal Contribution */}
          <div className="space-y-4 p-6 rounded-xl bg-slate-900/70 border border-slate-800">
            <div className="flex items-center gap-2 text-sm font-mono text-cyan-400 uppercase tracking-wider font-semibold">
              <Cpu className="w-4 h-4" />
              <span>What I Personally Built</span>
            </div>
            <ul className="space-y-2.5">
              {caseStudy.myContribution.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* System Architecture */}
          {caseStudy.architecture && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                <Workflow className="w-4 h-4" />
                <span>System Architecture</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {caseStudy.architecture.map((arch, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between">
                    <div className="text-xs font-mono text-cyan-400 font-bold mb-1">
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
            {/* Key Features */}
            <div className="space-y-3">
              <div className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                Key Features
              </div>
              <ul className="space-y-2">
                {caseStudy.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <span className="text-cyan-400">▹</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="space-y-3">
              <div className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Challenges & Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase text-amber-400 tracking-wider font-semibold">
                Technical Challenges
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {caseStudy.challenges}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-semibold">
                Result & Impact
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {caseStudy.result}
              </p>
            </div>
          </div>

        </div>

        {/* Footer Actions inside modal */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-900/90">
          <button
            onClick={onClose}
            className="text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            ← Close Case Study
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 flex items-center gap-1 transition-colors"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
