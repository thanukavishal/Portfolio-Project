import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUpRight, Star, Sparkles, Quote } from 'lucide-react';

export default function Hero({ onExploreProjects }) {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-palette-canvas">
      
      {/* Decorative ambient background curves matching editorial look */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-palette-teal/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 left-10 w-96 h-96 bg-palette-indigo/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Speech Bubble Tag matching reference: ( Hello! ) */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-white border border-palette-border shadow-sm text-palette-navy font-semibold text-xs tracking-wide">
            <span className="text-palette-teal">✦</span>
            <span>{personalInfo.greeting}</span>
          </div>
        </div>

        {/* Main Headline matching reference */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-10">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-palette-navy tracking-tight leading-[1.1] font-sans">
            I’m Thanuka, <br className="hidden sm:inline" />
            <span className="text-palette-navy">Full-Stack &</span> <br className="hidden sm:inline" />
            <span className="relative inline-block">
              AI Developer
              {/* Subtle underline accent */}
              <svg 
                className="absolute -bottom-2 left-0 w-full text-palette-teal h-2.5" 
                viewBox="0 0 250 12" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M2 9.5C50 2.5 150 2 248 9.5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </div>

        {/* Hero Central Stage: Left quote, Center Arch Frame, Right Experience badge */}
        <div className="relative max-w-5xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Quote / Recommendation snippet */}
          <div className="lg:col-span-3 text-center lg:text-left space-y-3 order-2 lg:order-1">
            <div className="text-palette-teal font-serif text-3xl leading-none">“</div>
            <p className="text-xs sm:text-sm text-palette-text-body leading-relaxed font-sans italic">
              {personalInfo.heroQuote}
            </p>
            <div className="text-[11px] font-bold text-palette-navy uppercase tracking-wider font-mono pt-1">
              — Academic & Peer Feedback
            </div>
          </div>

          {/* Center Column: Iconic Arch Portrait Card */}
          <div className="lg:col-span-6 flex flex-col items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              
              {/* Arch frame container matching PDF reference */}
              <div className="relative arch-frame overflow-hidden bg-gradient-to-b from-[#1e2b73] via-[#0a0b57] to-[#060738] p-3 shadow-2xl border-4 border-white">
                
                {/* Image backdrop circle */}
                <div className="arch-frame overflow-hidden relative aspect-[4/5] bg-gradient-to-tr from-palette-navy to-palette-indigo">
                  <img
                    src={personalInfo.portraitImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle gradient vignette at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-palette-navy/80 via-transparent to-transparent opacity-70 pointer-events-none" />

                  {/* Dual Action Pills floating directly at bottom of portrait matching reference */}
                  <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 px-4 z-10">
                    <button
                      onClick={onExploreProjects}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-palette-navy bg-white hover:bg-slate-100 shadow-md transition-all hover:scale-105"
                    >
                      <span>Portfolio</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-palette-teal" />
                    </button>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-palette-teal hover:bg-palette-teal-light shadow-md transition-all hover:scale-105"
                    >
                      <span>Hire me</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Floating Badge Top Right: ★★★★★ Experience */}
              <div className="absolute -top-4 -right-2 sm:-right-6 bg-white/95 backdrop-blur-sm border border-palette-border rounded-2xl p-3.5 shadow-xl flex flex-col items-center text-center space-y-1 z-20">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
                <div className="text-base font-extrabold text-palette-navy leading-none">
                  {personalInfo.experienceYears} Years
                </div>
                <div className="text-[10px] text-palette-text-muted font-medium">
                  {personalInfo.experienceSubtitle}
                </div>
              </div>

              {/* Floating Pill Bottom Left: University of Peradeniya */}
              <div className="absolute -bottom-4 -left-2 sm:-left-6 bg-white/95 backdrop-blur-sm border border-palette-border rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2.5 z-20">
                <span className="w-2.5 h-2.5 rounded-full bg-palette-teal animate-pulse" />
                <div className="text-left">
                  <div className="text-xs font-extrabold text-palette-navy leading-none">
                    University of Peradeniya
                  </div>
                  <div className="text-[10px] text-palette-text-muted">
                    BSc (Hons.) Computer Science
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Brief capability tags matching reference */}
          <div className="lg:col-span-3 text-center lg:text-right space-y-4 order-3">
            <div className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Specialization
            </div>
            <div className="space-y-2 text-xs sm:text-sm font-semibold text-palette-navy">
              <div className="p-2.5 rounded-xl bg-white border border-palette-border shadow-sm hover:border-palette-teal transition-colors">
                ✦ MERN Full-Stack Applications
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-palette-border shadow-sm hover:border-palette-teal transition-colors">
                ✦ Python & Computer Vision
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-palette-border shadow-sm hover:border-palette-teal transition-colors">
                ✦ Modern UI/UX Prototyping
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
