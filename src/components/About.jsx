import React from 'react';
import { aboutCards, personalInfo } from '../data/portfolioData';
import { GraduationCap, Terminal, Palette, Compass } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  Terminal: Terminal,
  Palette: Palette,
  Compass: Compass,
};

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            01 / Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-cyan-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Bio Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="prose prose-invert max-w-none text-slate-300 text-base sm:text-lg leading-relaxed space-y-4">
              <p>
                I'm <span className="text-white font-semibold">Thanuka Vishal</span>, a Computer Science undergraduate at the <span className="text-cyan-400 font-medium">University of Peradeniya</span>. I enjoy engineering systems where solid computing foundations intersect with creative design and human intuition.
              </p>
              <p>
                From building robust full-stack platforms using the <span className="text-slate-200 font-mono text-sm bg-slate-800/80 px-1.5 py-0.5 rounded">MERN</span> stack to exploring computer vision algorithms in <span className="text-slate-200 font-mono text-sm bg-slate-800/80 px-1.5 py-0.5 rounded">Python & OpenCV</span>, I focus on building reliable software that solves tangible problems.
              </p>
              <p>
                Beyond code, my active background in graphic design and student leadership as Vice President of the Leo Club enables me to bridge technical implementation with clear visual communication and collaborative team dynamics.
              </p>
            </div>

            {/* Quote / Highlight */}
            <div className="p-4 rounded-xl bg-slate-900/60 border-l-4 border-cyan-500 border-y border-r border-slate-800 text-sm text-slate-300 italic">
              "Great software shouldn't just run efficiently under the hood — it must communicate value effortlessly to the people using it."
            </div>
          </div>

          {/* Right: 4 Structured Quick-Scan Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aboutCards.map((card, idx) => {
                const IconComponent = iconMap[card.icon] || Terminal;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl glass-panel glass-panel-hover group relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 group-hover:scale-110 group-hover:border-cyan-500/60 transition-all duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {card.title}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {card.subtitle}
                    </h3>
                    
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
