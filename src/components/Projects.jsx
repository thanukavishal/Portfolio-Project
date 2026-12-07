import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { featuredProjects } from '../data/portfolioData';
import { ArrowRight, ExternalLink, Github, BookOpen } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function Projects({ onOpenCaseStudy, onNavigateAllProjects, projects: propProjects }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { terminalMode } = useTerminalMode();

  const accentText = terminalMode ? 'text-emerald-400' : 'text-cyan-400';
  const accentPill = terminalMode
    ? 'bg-emerald-400 text-[#080B1A]'
    : 'bg-cyan-400 text-[#080B1A]';
  const accentBorderHover = terminalMode ? 'hover:border-emerald-400/40' : 'hover:border-cyan-400/40';

  const categories = ['All', 'Web Development', 'AI / ML', 'UI / UX'];

  const projectBadgeMap = {
    luminalearn: 'MERN',
    'omr-to-midi': 'CV',
    campussphere: 'Web App',
  };

  const sourceProjects =
    propProjects && propProjects.length > 0 ? propProjects : featuredProjects;

  const filteredProjects = sourceProjects.filter((project) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Web Development') {
      return project.category.includes('MERN') || project.category.includes('Web');
    }
    if (selectedCategory === 'AI / ML') {
      return project.category.includes('AI') || project.category.includes('Vision');
    }
    if (selectedCategory === 'UI / UX') {
      return project.tags.some(
        (t) => t.includes('UI') || t.includes('Design') || t.includes('Tailwind')
      );
    }
    return true;
  });

  return (
    <section id="projects" className="py-24 px-6 bg-[#050713]/70 border-t border-white/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className={`font-mono text-xs uppercase tracking-widest ${accentText}`}>
              02 / selected work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Featured Projects.
            </h2>
            <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
              End-to-end products and engineering case studies.
            </p>

            <div className="pt-2">
              <button
                onClick={onNavigateAllProjects}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium text-slate-200 bg-white/[0.03] border border-white/15 ${accentBorderHover} hover:text-white transition-all cursor-pointer`}
              >
                <span>View All Projects</span>
                <ArrowRight className={`w-3.5 h-3.5 ${accentText}`} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-xs font-mono px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  selectedCategory === category
                    ? `${accentPill} font-semibold`
                    : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const badge = projectBadgeMap[project.id] || project.category;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden ${accentBorderHover} hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#080B1A]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3">
                      <span
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#080B1A]/90 backdrop-blur-md ${accentText} border border-white/15`}
                      >
                        {badge}
                      </span>
                    </div>

                    <div className="absolute inset-0 bg-[#080B1A]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => onOpenCaseStudy(project)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold ${accentPill} shadow-lg cursor-pointer`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Case Study</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3
                      onClick={() => onOpenCaseStudy(project)}
                      className="font-display text-lg font-semibold text-white group-hover:text-white transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs text-slate-400">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>GitHub</span>
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
