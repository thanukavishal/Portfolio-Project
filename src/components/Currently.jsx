import React from 'react';
import { currently } from '../data/portfolioData';
import { GraduationCap, Code2, Sparkles, Rocket } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  Code2: Code2,
  Sparkles: Sparkles,
  Rocket: Rocket,
};

export default function Currently() {
  return (
    <section className="py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl glass-panel p-6 border border-slate-800/80 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-slate-950/90 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              <h2 className="text-sm font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                Currently / Live Status
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Updated September 2026 • University of Peradeniya
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
            {currently.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Sparkles;
              return (
                <div 
                  key={index}
                  className="rounded-xl p-4 bg-slate-950/40 border border-slate-800/60 hover:border-cyan-500/30 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-lg bg-slate-900 text-cyan-400 border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                        {item.badge}
                      </span>
                    </div>
                    <div className="font-semibold text-sm text-slate-200 group-hover:text-white transition-colors">
                      {item.title}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
