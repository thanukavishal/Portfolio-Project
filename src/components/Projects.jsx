import React, { useState } from 'react';
import { featuredProjects } from '../data/portfolioData';
import { ArrowRight, ExternalLink, Github, BookOpen } from 'lucide-react';

export default function Projects({ onOpenCaseStudy, onNavigateAllProjects }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Development', 'AI / ML', 'UI / UX'];

  const projectBadgeMap = {
    'luminalearn': 'MERN',
    'omr-to-midi': 'CV',
    'campussphere': 'Web App'
  };

  const filteredProjects = featuredProjects.filter(project => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Web Development') {
      return project.category.includes('MERN') || project.category.includes('Web');
    }
    if (selectedCategory === 'AI / ML') {
      return project.category.includes('AI') || project.category.includes('Vision');
    }
    if (selectedCategory === 'UI / UX') {
      return project.tags.some(t => t.includes('UI') || t.includes('Design') || t.includes('Tailwind'));
    }
    return true;
  });

  return (
    <section id="projects" className="py-20 lg:py-24 bg-[#0B0F24] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          
          {/* Left: Section tag, Title, Subtitle, and View All button */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#16C7B5] rounded-full" />
              <span className="text-xs font-bold text-[#16C7B5] uppercase tracking-wider">
                My Portfolio
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
              Explore some of my recent work and engineering achievements.
            </p>

            <div className="pt-2">
              <button
                onClick={onNavigateAllProjects}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#0F142D] hover:bg-[#13193A] border border-[#1F2752] hover:border-[#16C7B5]/50 shadow-md transition-all hover:scale-105 cursor-pointer"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 text-[#16C7B5]" />
              </button>
            </div>
          </div>

          {/* Right: Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#16C7B5] text-[#080B1A] shadow-md font-extrabold'
                    : 'bg-[#0F142D] text-slate-300 border border-[#1F2752] hover:border-[#16C7B5]/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        {/* 3-Column Modern Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => {
            const badge = projectBadgeMap[project.id] || project.category;

            return (
              <div
                key={project.id}
                className="bg-[#0F142D] rounded-2xl border border-[#1F2752] overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#16C7B5]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Project Image Preview with Badge */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Tag badge on top left */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#080B1A]/90 backdrop-blur-md text-[#16C7B5] border border-[#16C7B5]/30 shadow-sm">
                        {badge}
                      </span>
                    </div>

                    {/* Case study overlay button */}
                    <div className="absolute inset-0 bg-[#080B1A]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => onOpenCaseStudy(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Case Study</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 space-y-2.5">
                    <h3 
                      onClick={() => onOpenCaseStudy(project)}
                      className="text-lg sm:text-xl font-extrabold text-white group-hover:text-[#16C7B5] transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Live Demo ↗ and GitHub ↗ */}
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#1F2752] flex items-center justify-between text-xs font-bold text-slate-300">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#16C7B5] transition-colors cursor-pointer"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#16C7B5] transition-colors cursor-pointer"
                  >
                    <span>GitHub</span>
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
