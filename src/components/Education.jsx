import React from 'react';
import { educationData } from '../data/portfolioData';
import { GraduationCap, BookOpen, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            05 / Academic
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <div className="w-12 h-1 bg-cyan-500 rounded-full" />
          <p className="text-slate-400 text-sm sm:text-base max-w-xl pt-1">
            Formal computer science and foundational physical sciences background.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl glass-panel glass-panel-hover border border-slate-800 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-cyan-400">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {edu.institution}
                      </h3>
                      <div className="text-sm font-semibold text-cyan-400">
                        {edu.degree}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800 shrink-0">
                    {edu.period}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed">
                  {edu.description}
                </p>

                {/* Coursework Tags */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Relevant Coursework & Focus:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-slate-900/90 text-slate-300 border border-slate-800/80"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer Status */}
              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Status:</span>
                <span className="text-emerald-400 font-semibold">{edu.status}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
