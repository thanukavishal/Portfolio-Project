import React from 'react';
import { whyHireMeStats, personalInfo } from '../data/portfolioData';
import { CheckCircle2, ArrowUpRight, Award, Code, Sparkles } from 'lucide-react';

export default function WhyHireMe() {
  return (
    <section id="about" className="py-24 bg-palette-canvas relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Portrait / Arch Visual matching PDF reference */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px]">
              
              {/* Circular arch glowing frame */}
              <div className="arch-frame overflow-hidden bg-gradient-to-b from-palette-navy via-palette-indigo to-palette-steel p-2 shadow-2xl border-4 border-white">
                <div className="arch-frame overflow-hidden aspect-[4/5] bg-slate-900 relative">
                  <img
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80"
                    alt="Why Hire Thanuka"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-palette-navy/70 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating Bottom Card: Top CS Undergrad */}
              <div className="absolute -bottom-6 -right-4 bg-white border border-palette-border rounded-2xl p-4 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-palette-teal-soft flex items-center justify-center text-palette-teal font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-palette-navy">
                    Dean's List / CS Student
                  </div>
                  <div className="text-[10px] text-palette-text-muted">
                    University of Peradeniya
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Narrative, Big Stats, and CTA matching reference */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
                Value Proposition
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-palette-navy tracking-tight">
                Why <span className="text-palette-teal">Hire me?</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-palette-text-body leading-relaxed">
              {whyHireMeStats.description}
            </p>

            {/* Big Stat Counters matching reference: 450+ 450+ */}
            <div className="grid grid-cols-2 gap-6 pt-2 pb-2">
              {whyHireMeStats.stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-palette-border shadow-sm">
                  <div className="text-3xl sm:text-4xl font-extrabold text-palette-navy font-sans tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-palette-text-muted uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bullet points */}
            <ul className="space-y-2.5 pt-1">
              {whyHireMeStats.subpoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-palette-navy font-medium">
                  <CheckCircle2 className="w-4 h-4 text-palette-teal shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Pill CTA Button */}
            <div className="pt-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-palette-navy hover:bg-palette-indigo shadow-lg shadow-palette-navy/15 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <span>Hire me</span>
                <ArrowUpRight className="w-4 h-4 text-palette-teal" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
