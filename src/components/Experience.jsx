import React from 'react';
import { experiences } from '../data/portfolioData';
import { Award, Users, Palette, Code, CheckCircle2, Calendar } from 'lucide-react';

const iconMap = {
  Leadership: Users,
  "Creative & Design": Palette,
  "Advocacy & Media": Award,
  Engineering: Code,
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            04 / Involvement
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Experience & Leadership
          </h2>
          <div className="w-12 h-1 bg-cyan-500 rounded-full" />
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl pt-1">
            Roles where I take responsibility, direct design initiatives, and lead cross-functional student teams.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp, idx) => {
            const IconComponent = iconMap[exp.type] || Award;
            return (
              <div key={idx} className="relative pl-8 md:pl-10 group">
                
                {/* Timeline Dot with Icon */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-500/80 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-500/20 group-hover:scale-110 group-hover:border-cyan-300 transition-transform">
                  <IconComponent className="w-3.5 h-3.5" />
                </div>

                {/* Left Date label for desktop */}
                <div className="hidden md:block absolute -left-36 top-2 text-xs font-mono text-cyan-400/90 font-medium text-right w-24">
                  {exp.period}
                </div>

                {/* Content Box */}
                <div className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-4">
                  
                  {/* Title & Org */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-slate-300">
                        {exp.organization}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="md:hidden inline-flex items-center gap-1 text-xs font-mono text-cyan-400">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 pt-1">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400/80 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
