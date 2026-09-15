import React, { useState } from 'react';
import { sampleProjectsArchive } from '../data/portfolioData';
import { ArrowLeft, ArrowUpRight, Search, BookOpen, Github, ExternalLink, Sparkles } from 'lucide-react';

export default function AllProjectsPage({ onBackToHome, onOpenCaseStudy }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Full-Stack MERN', 'AI / Computer Vision', 'Full-Stack Web', 'Full-Stack / Template'];

  const filteredProjects = sampleProjectsArchive.filter((proj) => {
    const matchesFilter = activeFilter === 'All' || proj.category.toLowerCase().includes(activeFilter.toLowerCase());
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-palette-canvas pt-28 pb-24 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb / Back Button */}
        <div className="mb-8">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-palette-navy bg-white border border-palette-border shadow-sm hover:bg-slate-50 transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-palette-teal" />
            <span>Back to Portfolio</span>
          </button>
        </div>

        {/* Header Title */}
        <div className="space-y-3 mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
            Repository & Systems
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-palette-navy tracking-tight">
            All Projects & <span className="text-palette-teal">Case Studies</span>
          </h1>
          <p className="text-sm sm:text-base text-palette-text-body max-w-2xl leading-relaxed">
            A comprehensive catalog of academic software, computer vision experiments, full-stack applications, and expandable project architectures.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-palette-border">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? 'bg-palette-navy text-white shadow-md'
                    : 'bg-white text-palette-text-body hover:text-palette-navy border border-palette-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-palette-border text-xs text-palette-navy placeholder-slate-400 focus:outline-none focus:border-palette-teal shadow-sm"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-palette-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Project Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-md">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-mono font-bold text-palette-navy shadow-sm">
                    {project.category}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-palette-navy group-hover:text-palette-teal transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <div className="text-xs font-semibold text-palette-text-muted">
                    {project.subtitle}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-palette-text-body leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-palette-canvas text-palette-navy font-medium border border-palette-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-palette-border flex items-center justify-between gap-3">
                <button
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-palette-navy hover:bg-palette-indigo transition-all shadow-sm"
                >
                  <BookOpen className="w-3.5 h-3.5 text-palette-teal" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-full bg-palette-canvas hover:bg-slate-200 text-palette-navy transition-colors"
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
                      className="p-2 rounded-full bg-palette-canvas hover:bg-slate-200 text-palette-navy transition-colors"
                      title="Live Preview"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Ready to add more projects note */}
        <div className="mt-16 p-6 rounded-2xl bg-palette-teal-soft border border-palette-teal/30 text-center space-y-1">
          <div className="text-sm font-bold text-palette-navy">
            ✦ Expandable Project Architecture
          </div>
          <p className="text-xs text-palette-text-body">
            New academic and production projects can be added to this gallery by appending entries to <code className="font-mono text-palette-teal font-bold">src/data/portfolioData.js</code>.
          </p>
        </div>

      </div>
    </div>
  );
}
