import React from 'react';
import { servicesData } from '../data/portfolioData';
import { ArrowUpRight, Sparkles, Layers } from 'lucide-react';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-20 bg-palette-canvas relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-palette-navy tracking-tight">
              My <span className="text-palette-teal">Services</span>
            </h2>
          </div>

          <p className="text-sm text-palette-text-body max-w-md leading-relaxed">
            Delivering high-performance software engineering, computer vision solutions, and clean user-centered design systems.
          </p>
        </div>

        {/* 3 Interactive Cards matching PDF reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-6 border border-palette-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Title & Category */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-palette-teal-soft text-palette-teal font-bold">
                  {service.category}
                </span>
                <h3 className="text-xl font-extrabold text-palette-navy group-hover:text-palette-teal transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-palette-text-body leading-relaxed line-clamp-2">
                  {service.description}
                </p>
              </div>

              {/* Preview Window Mockup */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200 shadow-inner my-4 group-hover:scale-[1.02] transition-transform duration-300">
                <img
                  src={service.mockupImg}
                  alt={service.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-palette-navy/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Card Bottom: Tags and Circular Arrow Button ↗ */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-palette-navy font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Circular Arrow Button matching reference */}
                <a
                  href="#projects"
                  className="w-10 h-10 rounded-full bg-palette-navy text-white flex items-center justify-center shrink-0 group-hover:bg-palette-teal transition-colors shadow-sm"
                  aria-label={`Explore ${service.title}`}
                >
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Carousel indicator dots matching reference */}
        <div className="flex justify-center items-center gap-2 mt-10">
          <span className="w-6 h-2 rounded-full bg-palette-navy" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
        </div>

      </div>
    </section>
  );
}
