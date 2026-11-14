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
    <div className="min-h-screen bg-[#080B1A] pt-28 pb-24 animate-fade-in text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb / Back Button */}
        <div className="mb-8">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-white bg-[#0F142D] border border-[#1F2752] shadow-sm hover:bg-[#13193A] hover:border-[#16C7B5]/40 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#16C7B5]" />
            <span>Back to Portfolio</span>
          </button>
        </div>

        {/* Header Title */}
        <div className="space-y-3 mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#16C7B5] font-bold">
            Repository & Systems
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            All Projects & <span className="text-[#16C7B5]">Case Studies</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            A comprehensive catalog of academic software, computer vision experiments, full-stack applications, and expandable project architectures.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#1F2752]">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#16C7B5] text-[#080B1A] font-extrabold shadow-md'
                    : 'bg-[#0F142D] text-slate-300 hover:text-white border border-[#1F2752] hover:border-[#16C7B5]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#0F142D] border border-[#1F2752] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#16C7B5] shadow-sm"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#0F142D] rounded-3xl p-6 sm:p-7 border border-[#1F2752] shadow-sm hover:shadow-2xl hover:border-[#16C7B5]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Project Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-950 shadow-md">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#080B1A]/90 backdrop-blur-sm text-[11px] font-mono font-bold text-[#16C7B5] border border-[#16C7B5]/30 shadow-sm">
                    {project.category}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-[#16C7B5] transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#16C7B5] transition-colors" />
                  </h3>
                  <div className="text-xs font-semibold text-[#16C7B5]">
                    {project.subtitle}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#080B1A] text-slate-300 font-medium border border-[#1F2752]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-[#1F2752] flex items-center justify-between gap-3">
                <button
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] transition-all shadow-sm cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#080B1A]" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-full bg-[#080B1A] border border-[#1F2752] hover:border-[#16C7B5]/40 text-slate-300 hover:text-white transition-colors"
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
                      className="p-2 rounded-full bg-[#080B1A] border border-[#1F2752] hover:border-[#16C7B5]/40 text-slate-300 hover:text-white transition-colors"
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
        <div className="mt-16 p-6 rounded-2xl bg-[#0F142D] border border-[#16C7B5]/30 text-center space-y-1">
          <div className="text-sm font-bold text-white">
            ✦ Expandable Project Architecture
          </div>
          <p className="text-xs text-slate-300">
            New academic and production projects can be added to this gallery by appending entries to <code className="font-mono text-[#16C7B5] font-bold">src/data/portfolioData.js</code>.
          </p>
        </div>

      </div>
    </div>
  );
}
