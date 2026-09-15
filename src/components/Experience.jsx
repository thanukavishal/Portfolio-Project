import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white relative border-y border-palette-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
            Leadership & Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-palette-navy tracking-tight">
            My Work <span className="text-palette-teal">Experience</span>
          </h2>
          <div className="w-12 h-1 bg-palette-navy mx-auto rounded-full mt-3" />
        </div>

        {/* Timeline Matching Reference Style */}
        <div className="space-y-12 relative">
          {experienceData.map((item, index) => (
            <div 
              key={index}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start group"
            >
              {/* Left Column: Organization & Period */}
              <div className="md:col-span-4 md:text-right space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-palette-navy group-hover:text-palette-teal transition-colors">
                  {item.organization}
                </h3>
                <div className="text-xs font-mono text-palette-text-muted font-medium">
                  {item.period}
                </div>
              </div>

              {/* Center Column: Node Dot with Connector */}
              <div className="hidden md:flex md:col-span-1 justify-center relative self-stretch">
                <div className="w-5 h-5 rounded-full border-2 border-palette-navy bg-white flex items-center justify-center z-10 group-hover:border-palette-teal group-hover:scale-110 transition-all">
                  <div className="w-2 h-2 rounded-full bg-palette-navy group-hover:bg-palette-teal" />
                </div>
                {index !== experienceData.length - 1 && (
                  <div className="absolute top-5 bottom-[-48px] w-0.5 bg-slate-200" />
                )}
              </div>

              {/* Right Column: Role & Summary Description */}
              <div className="md:col-span-7 space-y-2 pl-2 md:pl-0">
                <div className="inline-block text-sm sm:text-base font-bold text-palette-navy">
                  {item.role}
                </div>
                <p className="text-xs sm:text-sm text-palette-text-body leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
