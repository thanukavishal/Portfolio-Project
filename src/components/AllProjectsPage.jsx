import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sampleProjectsArchive } from '../data/portfolioData';
import { ArrowLeft, ArrowUpRight, Search, BookOpen, Github, ExternalLink } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function AllProjectsPage({ onBackToHome, onOpenCaseStudy, projects: propProjects }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { terminalMode } = useTerminalMode();

  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentPill = terminalMode
    ? 'bg-emerald-400 text-[#080B14]'
    : 'bg-[#24D6C4] text-[#080B14]';
  const accentBorderHover = terminalMode
    ? 'hover:border-emerald-400/40'
    : 'hover:border-[#24D6C4]/40';
  const accentFocus = terminalMode ? 'focus:border-emerald-400' : 'focus:border-[#24D6C4]';

  const categories = ['All', 'Full-Stack MERN', 'AI / Computer Vision', 'Full-Stack Web', 'Full-Stack / Template'];

  const sourceProjects =
    propProjects && propProjects.length > 0 ? propProjects : sampleProjectsArchive;

  const filteredProjects = sourceProjects.filter((proj) => {
    const matchesFilter = activeFilter === 'All' || proj.category.toLowerCase().includes(activeFilter.toLowerCase());
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#080B14] pt-28 pb-24 text-[#F1F5F9]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={onBackToHome}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono text-slate-200 bg-white/[0.03] border border-white/15 ${accentBorderHover} hover:text-white transition-all cursor-pointer`}
          >
            <ArrowLeft className={`w-3.5 h-3.5 ${accentText}`} />
            <span>{terminalMode ? 'cd ..' : 'Back to Portfolio'}</span>
          </button>
        </div>

        {/* Header */}
        <div className="space-y-3 mb-12">
          <p className={`font-mono text-xs uppercase tracking-widest ${accentText}`}>
            02 / archive &amp; case studies
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
            All Projects &amp; <span className={accentText}>Case Studies</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            A complete catalog of full-stack applications, computer vision experiments, and expandable system architectures.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  activeFilter === cat
                    ? `${accentPill} font-semibold`
                    : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/10 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 rounded-full bg-white/[0.03] border border-white/15 text-xs font-mono text-white placeholder-slate-500 focus:outline-none ${accentFocus}`}
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-2xl p-6 border border-white/10 bg-white/[0.02] ${accentBorderHover} hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}
            >
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#050713] border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#080B1A]/90 backdrop-blur-sm text-[11px] font-mono ${accentText} border border-white/15`}
                  >
                    {project.category}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3
                    onClick={() => onOpenCaseStudy(project)}
                    className="font-display text-xl font-semibold text-white flex items-center justify-between cursor-pointer"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className={`w-4 h-4 text-slate-500 group-hover:${accentText} transition-colors`} />
                  </h3>
                  <div className={`font-mono text-xs ${accentText}`}>{project.subtitle}</div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.03] text-slate-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  onClick={() => onOpenCaseStudy(project)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold ${accentPill} transition-opacity hover:opacity-90 cursor-pointer`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-2 rounded-full bg-white/[0.03] border border-white/15 ${accentBorderHover} text-slate-300 hover:text-white transition-colors`}
                      title="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-2 rounded-full bg-white/[0.03] border border-white/15 ${accentBorderHover} text-slate-300 hover:text-white transition-colors`}
                      title="Live Preview"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
