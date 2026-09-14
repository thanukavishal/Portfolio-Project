import React from 'react';
import { skillsData } from '../data/portfolioData';
import { 
  Code, 
  Globe, 
  Database, 
  Eye, 
  Wrench, 
  Terminal, 
  Cpu, 
  Layers 
} from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: skillsData.programming,
      accent: "cyan",
      desc: "Core algorithmic foundations & systems programming"
    },
    {
      title: "Web Development",
      icon: Globe,
      skills: skillsData.webDev,
      accent: "blue",
      desc: "Modern reactive frontends & scalable backend architectures"
    },
    {
      title: "Databases",
      icon: Database,
      skills: skillsData.databases,
      accent: "emerald",
      desc: "Document stores and relational relational schema design"
    },
    {
      title: "AI & Computer Vision",
      icon: Eye,
      skills: skillsData.aiVision,
      accent: "purple",
      desc: "Image processing, symbol extraction, and ML foundations"
    },
    {
      title: "Tools & Design",
      icon: Wrench,
      skills: skillsData.toolsDesign,
      accent: "amber",
      desc: "Version control, IDE environments, and UI prototyping"
    }
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            03 / Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-cyan-500 rounded-full" />
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl pt-1">
            Technologies and tools I work with regularly. Visually organized by domain without arbitrary percentage ratings.
          </p>
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between border border-slate-800 space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {cat.desc}
                      </p>
                    </div>
                  </div>

                  {/* Badges List */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-800/80 transition-all duration-200 group"
                      >
                        <span className="text-xs font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400 transition-colors">
                          • {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtle bottom indicator */}
                <div className="text-[11px] font-mono text-slate-500 border-t border-slate-800/60 pt-3 flex justify-between items-center">
                  <span>{cat.skills.length} items</span>
                  <span className="text-cyan-400/80">Active</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
