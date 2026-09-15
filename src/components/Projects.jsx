import React, { useState } from 'react';
import { featuredProjects } from '../data/portfolioData';
import { ArrowUpRight, BookOpen, ExternalLink, Github, Sparkles } from 'lucide-react';

export default function Projects({ onOpenCaseStudy, onNavigateAllProjects }) {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  return (
    <section id="projects" className="py-24 bg-white relative border-t border-palette-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with "See All" pill button matching reference */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Selected Showcase
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-palette-navy tracking-tight">
              Lets have a look at <br />
              my <span className="text-palette-teal">Portfolio</span>
            </h2>
          </div>

          {/* "See All" Button matching reference PDF */}
          <button
            onClick={onNavigateAllProjects}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-palette-navy hover:bg-palette-indigo shadow-md hover:shadow-lg transition-all"
          >
            <span>See All</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-palette-teal" />
          </button>
        </div>

        {/* Featured Project Cards Grid */}
        <div className="space-y-16">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="bg-palette-canvas rounded-3xl p-6 sm:p-10 border border-palette-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Top Tags Bar matching reference: Landing Page • Product Design • Animation... */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-palette-border/80 mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-3 py-1 rounded-full bg-white text-palette-navy border border-palette-border font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="text-xs font-mono text-palette-text-muted">
                  0{idx + 1} / 0{featuredProjects.length}
                </span>
              </div>

              {/* Two Column Project Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Device/Mockup Display */}
                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-xl border border-slate-200 group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-palette-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Right: Title, Description, and Actions matching reference */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-palette-teal font-bold">
                      {project.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-palette-navy tracking-tight flex items-center gap-2 group">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-palette-teal" />
                    </h3>
                    <div className="text-xs sm:text-sm font-semibold text-palette-text-muted">
                      {project.subtitle}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-palette-text-body leading-relaxed">
                    {project.description}
                  </p>

                  {/* Actions: Case Study & External Links */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onOpenCaseStudy(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-palette-navy hover:bg-palette-indigo shadow-md transition-all hover:scale-105"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-palette-teal" />
                      <span>Read Case Study</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-palette-navy bg-white hover:bg-slate-100 border border-palette-border transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to view all projects */}
        <div className="mt-16 text-center">
          <button
            onClick={onNavigateAllProjects}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold text-palette-navy bg-slate-100 hover:bg-slate-200 border border-palette-border transition-all hover:-translate-y-0.5"
          >
            <span>Explore All Projects & Prototypes</span>
            <ArrowUpRight className="w-4 h-4 text-palette-teal" />
          </button>
        </div>

      </div>
    </section>
  );
}
