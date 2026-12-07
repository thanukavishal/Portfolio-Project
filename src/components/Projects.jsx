import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredProjects } from '../data/portfolioData';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Github,
  Layers,
  Monitor,
  GitBranch,
} from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

const projectIdentities = {
  luminalearn: {
    index: '01',
    label: '01 / FEATURED PROJECT',
    accentColor: '#24D6C4',
    tintBg: 'from-[#24D6C4]/15 via-[#101625] to-[#080B14]',
    metric: '80% faster attendance check-in',
    uiCaption: 'Institute Portal · QR Check-in & Fee Ledger',
  },
  'omr-to-midi': {
    index: '02',
    label: '02 / COMPUTER VISION',
    accentColor: '#38BDF8',
    tintBg: 'from-sky-400/15 via-[#101625] to-[#080B14]',
    metric: '90%+ note detection accuracy',
    uiCaption: 'OpenCV Staff Removal · Pitch & MIDI Encoder',
  },
  campussphere: {
    index: '03',
    label: '03 / FULL-STACK PLATFORM',
    accentColor: '#A78BFA',
    tintBg: 'from-violet-400/15 via-[#101625] to-[#080B14]',
    metric: 'Cross-faculty team matching',
    uiCaption: 'Resource Hub · Skill-Tag Collaboration Board',
  },
};

function enrichProject(proj) {
  const staticMatch = featuredProjects.find(
    (fp) =>
      fp.id === proj.id ||
      fp.title.toLowerCase() === (proj.title || '').toLowerCase()
  );
  if (!staticMatch) return proj;
  return {
    ...staticMatch,
    ...proj,
    tags: proj.tags && proj.tags.length > 0 ? proj.tags : staticMatch.tags,
    caseStudy:
      proj.caseStudy && proj.caseStudy.architecture
        ? proj.caseStudy
        : staticMatch.caseStudy,
  };
}

function ProjectPreviewStage({ project, identity, onOpenCaseStudy, isFlagship, terminalMode }) {
  const [viewMode, setViewMode] = useState('interface'); // 'interface' | 'architecture'
  const archSteps = project.caseStudy?.architecture || [];
  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';

  return (
    <div className="relative rounded-2xl border border-[#1B2636] bg-[#101625] overflow-hidden flex flex-col">
      {/* Top Interactive Switcher Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#1B2636] bg-[#0B101D]">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: identity.accentColor }}
          />
          <span className="font-mono text-[11px] text-[#9BA8B8] truncate max-w-[200px] sm:max-w-none">
            {viewMode === 'interface' ? identity.uiCaption : 'System Architecture & Pipeline'}
          </span>
        </div>

        {/* Distinctive UI <-> Architecture Toggle */}
        <div
          role="tablist"
          aria-label={`Preview mode for ${project.title}`}
          className="inline-flex items-center p-0.5 rounded-full bg-[#080B14] border border-[#1B2636]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'interface'}
            onClick={() => setViewMode('interface')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] transition-all cursor-pointer ${
              viewMode === 'interface'
                ? 'bg-[#24D6C4] text-[#080B14] font-semibold'
                : 'text-[#9BA8B8] hover:text-[#F1F5F9]'
            }`}
          >
            <Monitor className="w-3 h-3" />
            <span>Interface</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'architecture'}
            onClick={() => setViewMode('architecture')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] transition-all cursor-pointer ${
              viewMode === 'architecture'
                ? 'bg-[#24D6C4] text-[#080B14] font-semibold'
                : 'text-[#9BA8B8] hover:text-[#F1F5F9]'
            }`}
          >
            <GitBranch className="w-3 h-3" />
            <span>Architecture</span>
          </button>
        </div>
      </div>

      {/* Stage Viewport */}
      <div
        className={`relative overflow-hidden ${
          isFlagship ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[16/10]'
        } bg-[#080B14]`}
      >
        <AnimatePresence mode="wait">
          {viewMode === 'interface' ? (
            <motion.div
              key="interface"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="relative w-full h-full group/stage"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center group-hover/stage:scale-105 transition-transform duration-700"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${identity.tintBg} opacity-75`}
              />

              {/* Bottom Metric & Hover Reveal Case Study Trigger */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#9BA8B8]">
                    Verified Outcome
                  </div>
                  <div className="font-display text-sm sm:text-base font-semibold text-[#F1F5F9]">
                    {identity.metric}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#24D6C4] text-[#080B14] hover:bg-[#4AE8D8] transition-all shadow-lg cursor-pointer shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Case Study</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="relative w-full h-full p-4 sm:p-6 bg-[#080B14] bg-tech-grid flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1B2636]">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F1F5F9]">
                  <Layers className={`w-3.5 h-3.5 ${accentText}`} />
                  <span>Design-to-Production Pipeline</span>
                </div>
                <span className="font-mono text-[10px] text-[#9BA8B8]">
                  {archSteps.length} Layers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-auto py-3">
                {archSteps.map((step, sIdx) => (
                  <div
                    key={step.label}
                    className="relative p-3 rounded-xl bg-[#101625]/95 border border-[#1B2636] hover:border-[#24D6C4]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`font-mono text-[10px] font-semibold ${accentText}`}>
                        0{sIdx + 1} · {step.label}
                      </span>
                      {sIdx < archSteps.length - 1 && (
                        <span className="font-mono text-[10px] text-[#64748B]">→</span>
                      )}
                    </div>
                    <p className="text-xs text-[#9BA8B8] leading-snug line-clamp-2">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#1B2636] flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#9BA8B8] truncate">
                  {project.caseStudy?.challenges
                    ? `Solved: ${project.caseStudy.challenges.slice(0, 56)}…`
                    : project.subtitle}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className={`font-mono text-[11px] ${accentText} hover:underline shrink-0 cursor-pointer`}
                >
                  Full Deep-Dive →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Projects({ onOpenCaseStudy, onNavigateAllProjects, projects: propProjects }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { terminalMode } = useTerminalMode();

  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentPill = terminalMode
    ? 'bg-emerald-400 text-[#080B14]'
    : 'bg-[#24D6C4] text-[#080B14]';

  const categories = ['All', 'Web Development', 'AI / ML', 'UI / UX'];

  const rawSource =
    propProjects && propProjects.length > 0 ? propProjects : featuredProjects;
  const sourceProjects = rawSource.map(enrichProject);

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

  const flagshipProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1);

  return (
    <section
      id="projects"
      className="py-28 lg:py-36 px-5 sm:px-6 bg-[#080B14] relative overflow-hidden"
    >
      {/* Subtle Radial Accent Glow */}
      <div
        className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-[#24D6C4]/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-14 border-b border-[#1B2636]">
          <div className="space-y-3 max-w-2xl">
            <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accentText}`}>
              01 / selected work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F5F9]">
              Signature Projects.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA8B8] leading-relaxed">
              Toggle any project preview between its live interface and underlying system
              architecture—connecting visual craft directly to engineering decisions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs font-mono px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    selectedCategory === category
                      ? `${accentPill} font-semibold`
                      : 'bg-[#101625] text-[#9BA8B8] border border-[#1B2636] hover:border-[#24D6C4]/40 hover:text-[#F1F5F9]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              onClick={onNavigateAllProjects}
              className="inline-flex items-center gap-2 font-mono text-xs text-[#9BA8B8] hover:text-[#24D6C4] transition-colors cursor-pointer"
            >
              <span>Browse full project archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 01 / FEATURED FLAGSHIP SHOWCASE */}
        {flagshipProject && (() => {
          const identity = projectIdentities[flagshipProject.id] || {
            index: '01',
            label: '01 / FEATURED PROJECT',
            accentColor: '#24D6C4',
            tintBg: 'from-[#24D6C4]/15 via-[#101625] to-[#080B14]',
            metric: flagshipProject.caseStudy?.result || flagshipProject.subtitle,
            uiCaption: flagshipProject.subtitle,
          };

          return (
            <motion.article
              key={flagshipProject.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 mb-16 border-b border-[#1B2636]"
            >
              {/* Left 7 Cols: Interactive Preview Stage */}
              <div className="lg:col-span-7">
                <ProjectPreviewStage
                  project={flagshipProject}
                  identity={identity}
                  onOpenCaseStudy={onOpenCaseStudy}
                  isFlagship
                  terminalMode={terminalMode}
                />
              </div>

              {/* Right 5 Cols: Editorial Story */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-xs uppercase tracking-[0.18em] ${accentText}`}>
                    {identity.label}
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#101625] border border-[#1B2636] text-[#9BA8B8]">
                    {flagshipProject.category}
                  </span>
                </div>

                <div>
                  <h3
                    onClick={() => onOpenCaseStudy(flagshipProject)}
                    className="font-display text-3xl sm:text-4xl font-bold text-[#F1F5F9] hover:text-[#24D6C4] transition-colors cursor-pointer"
                  >
                    {flagshipProject.title}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-[#9BA8B8] mt-1">
                    {flagshipProject.subtitle}
                  </p>
                </div>

                <p className="text-base text-[#9BA8B8] leading-relaxed">
                  {flagshipProject.description}
                </p>

                {/* Actual Technologies */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {flagshipProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#101625] border border-[#1B2636] text-[#F1F5F9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-[#1B2636]">
                  <button
                    onClick={() => onOpenCaseStudy(flagshipProject)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold ${accentPill} hover:opacity-90 transition-opacity cursor-pointer`}
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {flagshipProject.liveUrl && (
                    <a
                      href={flagshipProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9BA8B8] hover:text-[#F1F5F9] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {flagshipProject.githubUrl && (
                    <a
                      href={flagshipProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9BA8B8] hover:text-[#F1F5F9] transition-colors"
                    >
                      <span>Source</span>
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })()}

        {/* 02 & 03 / ASYMMETRIC EDITORIAL PAIR */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {secondaryProjects.map((project, idx) => {
              const identity = projectIdentities[project.id] || {
                index: `0${idx + 2}`,
                label: `0${idx + 2} / ${project.category.toUpperCase()}`,
                accentColor: idx === 0 ? '#38BDF8' : '#A78BFA',
                tintBg: 'from-[#24D6C4]/15 via-[#101625] to-[#080B14]',
                metric: project.caseStudy?.result || project.subtitle,
                uiCaption: project.subtitle,
              };

              // Asymmetric column split (7 / 5 on desktop for visual rhythm)
              const colSpan =
                secondaryProjects.length === 2
                  ? idx === 0
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5'
                  : 'lg:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`${colSpan} flex flex-col justify-between space-y-6`}
                >
                  <div className="space-y-5">
                    <ProjectPreviewStage
                      project={project}
                      identity={identity}
                      onOpenCaseStudy={onOpenCaseStudy}
                      isFlagship={false}
                      terminalMode={terminalMode}
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="font-mono text-xs uppercase tracking-[0.18em]"
                        style={{ color: identity.accentColor }}
                      >
                        {identity.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#9BA8B8]">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h3
                        onClick={() => onOpenCaseStudy(project)}
                        className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9] hover:text-[#24D6C4] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#9BA8B8] leading-relaxed mt-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#101625] border border-[#1B2636] text-[#9BA8B8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1B2636] flex items-center justify-between gap-4">
                    <button
                      onClick={() => onOpenCaseStudy(project)}
                      className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium ${accentText} hover:underline cursor-pointer`}
                    >
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-4 font-mono text-xs text-[#9BA8B8]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#F1F5F9] transition-colors"
                        >
                          <span>Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#F1F5F9] transition-colors"
                        >
                          <span>GitHub</span>
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
