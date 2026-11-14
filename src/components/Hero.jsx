import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import portraitImg from '../assets/Thanuka_vishal.png';

export default function Hero({ onExploreProjects }) {
  const techStack = [
    {
      name: 'React',
      icon: (
        <svg className="w-5 h-5 text-[#00D8FF]" viewBox="0 0 115.3 100" fill="currentColor">
          <path d="M57.65 60.1a10.1 10.1 0 1 0 0-20.2 10.1 10.1 0 0 0 0 20.2zm0-24.3a14.2 14.2 0 1 1 0 28.4 14.2 14.2 0 0 1 0-28.4z" />
          <path d="M57.65 89.8c-23.7 0-44.4-11.4-53.5-27.2-2.1-3.6-2.1-7.6 0-11.2C13.25 35.6 33.95 24.2 57.65 24.2s44.4 11.4 53.5 27.2c2.1 3.6 2.1 7.6 0 11.2-9.1 15.8-29.8 27.2-53.5 27.2zm0-61.4c-21.8 0-41 10.4-49.8 24.8-1.2 2-1.2 4.4 0 6.4 8.8 14.4 28 24.8 49.8 24.8s41-10.4 49.8-24.8c1.2-2 1.2-4.4 0-6.4-8.8-14.4-28-24.8-49.8-24.8z" />
          <path d="M85.5 73.7c-11.8 20.5-28.5 32.9-44.6 32.9-4.2 0-8.2-.8-11.8-2.9-3.6-2.1-5.6-5.6-5.6-9.8 0-23.7 18.2-46.8 41.9-60.5s44.4-11.4 53.5-2.9c3.6 3.4 4.5 7.7 2.4 11.3-9.1 15.8-24 31.9-35.8 31.9zm-41-4c10.9 0 24.8-10.7 34.6-27.7 1.2-2 .7-4.5-.9-5.9-4.7-4.4-19.1-3.2-38.3 7.9S7.8 71.3 7.8 89.9c0 1.9.8 3.5 2.4 4.4 1.7 1 3.7 1.3 5.8 1.3 13.9 0 28.5-10.9 28.5-25.9z" />
          <path d="M29.8 73.7C18 53.2 14.3 33.1 20 23.2c2.1-3.6 5.6-5.6 9.8-5.6 4.2 0 8.2.8 11.8 2.9 23.7 13.7 38.2 36.8 38.2 60.5 0 4.2-2 7.7-5.6 9.8-9.1 8.5-29.8 3.4-44.4-17.1zm41-4C59.9 52.8 46 42.1 36.2 25.1c-1.2-2-3.7-2.6-5.8-1.4-1.7 1-2.4 2.6-2.4 4.4 0 18.6 15.3 40.8 34.6 51.9 19.2 11.1 33.6 12.3 38.3 7.9 1.6-1.4 2.1-3.9.9-5.9-9.8-4-23.7-8.3-31-8.3z" />
        </svg>
      )
    },
    {
      name: 'Node.js',
      icon: (
        <svg className="w-5 h-5 text-[#539E43]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.9 8.4v7.2L12 19.7l7.1-4.1V8.4L12 4.3z" />
        </svg>
      )
    },
    {
      name: 'Python',
      icon: (
        <svg className="w-5 h-5 text-[#3776AB]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.91 2c-3.1 0-5.02.26-5.02 1.55v2.85h5.02v.78H4.66C3.25 7.18 2 8.46 2 10.65c0 2.2 1.15 3.38 2.66 3.38h1.56v-2.18c0-1.63 1.38-3.08 3.08-3.08h5.03c1.4 0 2.53-1.15 2.53-2.55V3.55C16.86 2.26 15.01 2 11.91 2zm-1.54 1.52c.42 0 .76.34.76.77s-.34.77-.76.77a.77.77 0 0 1-.77-.77c0-.43.34-.77.77-.77zm4.28 9.81c0 1.63-1.38 3.08-3.08 3.08H6.54c-1.4 0-2.53 1.15-2.53 2.55v2.67C4.01 22.92 5.86 23.2 8.96 23.2c3.1 0 5.02-.26 5.02-1.55v-2.85H8.96v-.78h7.25c1.41 0 2.66-1.28 2.66-3.47 0-2.2-1.15-3.38-2.66-3.38h-1.56v2.16zm1.54 6.88c-.42 0-.76-.34-.76-.77s.34-.77.76-.77.77.34.77.77c0 .43-.35.77-.77.77z"/>
        </svg>
      )
    },
    {
      name: 'Java',
      icon: (
        <svg className="w-5 h-5 text-[#E76F00]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9.1 18.2c-.8.1-1.6.2-2.3.4 2.8.8 6.4.8 9.3 0-.6-.2-1.4-.3-2.2-.4-1.6-.2-3.2-.2-4.8 0zm-1.4 2c-1.1.2-1.8.4-1.8.7 0 .5 2.6.9 6.1.9s6.1-.4 6.1-.9c0-.2-.7-.5-1.8-.7-2.6.4-5.9.4-8.6 0zm10-5.8c1.3.9 2.2 2.1 2.2 3.4 0 2.2-3.6 4-8 4s-8-1.8-8-4c0-1.4 1.5-2.7 3.8-3.5-.8.6-1.3 1.3-1.3 2 0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3c0-.7-.5-1.4-1.3-2 1.3.5 2.3 1.1 2.3 1.9 0 1.2-1.6 2.1-3.6 2.1s-3.6-.9-3.6-2.1c0-.4.2-.7.6-1-1.8.8-3 1.8-3 2.9 0 2 3.2 3.6 7.1 3.6s7.1-1.6 7.1-3.6c0-1.2-1.2-2.3-3.1-3zM8.3 8.8c.8 1 2.3 1.9 3.8 2.7 1.5-.9 2.3-1.8 2.3-2.8 0-1.6-1.8-2.9-4-2.9-.8 0-1.6.2-2.1.6 1.4.3 2.4 1.2 2.4 2.2 0 .9-.7 1.6-1.7 1.9-.3-.5-.5-1.1-.7-1.7zm3.8-6.8C10.4 3.4 9 5.3 9 7.4c0 1.5.8 2.8 2.1 3.7.8.6 1.7 1.1 2.7 1.7 2.1-1.2 3.4-2.7 3.4-4.5 0-2.4-2.2-4.4-5.1-6.3z"/>
        </svg>
      )
    },
    {
      name: 'MySQL',
      icon: (
        <svg className="w-5 h-5 text-[#00618A]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      )
    },
    {
      name: 'MongoDB',
      icon: (
        <svg className="w-5 h-5 text-[#47A248]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 1C12.001 1 5 6.643 5 13.071c0 4.143 3.143 7.786 7.001 9.929 3.857-2.143 7-5.786 7-9.929C19.001 6.643 12.001 1 12.001 1zm.643 18.286v-4.571c0-.357-.286-.643-.643-.643s-.643.286-.643.643v4.571C8.287 17.5 6.43 14.5 6.43 12.286c0-4.214 4.571-8.214 5.571-9.071 1 0.857 5.571 4.857 5.571 9.071 0 2.214-1.857 5.214-4.929 6.929z"/>
        </svg>
      )
    },
    {
      name: 'Figma',
      icon: (
        <svg className="w-5 h-5 text-[#F24E1E]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 2h4a4 4 0 0 1 4 4 4 4 0 0 1-4 4H8V2z M8 10h4a4 4 0 0 1 4 4 4 4 0 0 1-4 4H8v-8z M8 18h4a4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z M4 6a4 4 0 0 1 4-4v8H4a4 4 0 0 1 0-8z M4 14a4 4 0 0 1 4-4v8H4a4 4 0 0 1 0-4z"/>
        </svg>
      )
    },
    {
      name: 'Photoshop',
      icon: (
        <svg className="w-5 h-5 text-[#31A8FF]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18v18H3V3zm6.5 5.2h-3v7.6h1.5v-2.7h1.5c1.7 0 2.7-.9 2.7-2.5 0-1.5-1-2.4-2.7-2.4zm0 3.7h-1.5V9.4h1.5c.8 0 1.3.4 1.3 1.2 0 .8-.5 1.3-1.3 1.3zm8.3 1.4c-.6-.4-1.4-.7-2.1-.9-.6-.2-.9-.4-.9-.7 0-.3.3-.5.8-.5.6 0 1.2.2 1.8.6l.7-1.1c-.7-.5-1.6-.7-2.5-.7-1.4 0-2.4.8-2.4 2 0 .8.5 1.4 1.5 1.7.7.2 1.2.4 1.4.6.2.2.3.4.3.7 0 .4-.4.7-1 .7-.8 0-1.6-.3-2.3-.9l-.7 1.1c.8.7 1.9 1 3 1 1.6 0 2.6-.8 2.6-2.1 0-.9-.6-1.5-1.6-1.9z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#080B1A]">
      
      {/* Subtle organic background lines and ambient glow */}
      <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-[#16C7B5]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-[#13193A]/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Decorative clean contour lines */}
      <svg className="absolute top-20 right-10 w-[700px] h-[600px] opacity-25 pointer-events-none -z-10" viewBox="0 0 700 600" fill="none">
        <path d="M50 300C120 180 280 120 450 160C620 200 680 350 640 480C600 610 400 650 250 580" stroke="#16C7B5" strokeWidth="1.5" strokeDasharray="4 6" />
        <path d="M150 250C220 150 350 100 500 130C650 160 700 300 680 430" stroke="#1F2752" strokeWidth="1" opacity="0.6" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Desktop 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, intro, CTAs, tech stack */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Tag Badge: — Hello, I'm */}
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#16C7B5] rounded-full" />
              <span className="text-sm font-bold text-slate-300 tracking-wide">
                Hello, I'm
              </span>
            </div>

            {/* Confident, Prominent Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold text-white tracking-tight leading-[1.08] font-sans">
                Thanuka Vishal
              </h1>
              <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12] font-sans">
                Full-Stack & <br />
                <span className="text-[#16C7B5]">AI Developer</span>
              </h2>
            </div>

            {/* Professional Introduction Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed pt-1">
              I build innovative web applications, explore the power of AI, and turn creative ideas into impactful solutions.
            </p>

            {/* Action Buttons: View My Work & Let's Talk */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] shadow-lg shadow-[#16C7B5]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 text-[#080B1A]" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#0F142D] hover:bg-[#13193A] border border-[#1F2752] shadow-sm hover:shadow-md hover:border-[#16C7B5]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Let's Talk</span>
                <MessageSquare className="w-4 h-4 text-[#16C7B5]" />
              </a>
            </div>

            {/* Compact Technology Stack */}
            <div className="pt-6 border-t border-[#1F2752] max-w-xl">
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                {techStack.map((tech, idx) => (
                  <div key={tech.name} className="flex items-center">
                    <div 
                      className="w-10 h-10 rounded-xl bg-[#0F142D] border border-[#1F2752] shadow-xs flex items-center justify-center hover:scale-110 hover:border-[#16C7B5] hover:bg-[#13193A] transition-all cursor-default"
                      title={tech.name}
                    >
                      {tech.icon}
                    </div>
                    {/* Subtle divider before design tools */}
                    {idx === 5 && (
                      <div className="w-[1px] h-6 bg-[#1F2752] mx-2 hidden sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Confident Portrait with Swirl Accent & "Create. Innovate. Grow." */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] flex items-center justify-center">
              
              {/* Organic circular teal swirl graphic behind portrait */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-0">
                {/* Outer swirl circle */}
                <div className="w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-[#16C7B5]/30 via-[#16C7B5]/15 to-transparent blur-sm" />
                {/* Secondary inner circle */}
                <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full bg-gradient-to-br from-[#13193A]/40 via-[#16C7B5]/20 to-[#16C7B5]/40" />
                
                {/* Swirl stroke vector lines */}
                <svg className="absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] animate-[spin_60s_linear_infinite]" viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="180" stroke="#16C7B5" strokeWidth="1.5" strokeDasharray="8 12" opacity="0.6" fill="none" />
                  <circle cx="200" cy="200" r="140" stroke="#1F2752" strokeWidth="1" strokeDasharray="4 8" opacity="0.5" fill="none" />
                </svg>
              </div>

              {/* Minimal floating accent elements */}
              <div className="absolute top-10 right-4 w-3.5 h-3.5 bg-[#16C7B5] rounded-sm rotate-45 shadow-sm shadow-[#16C7B5]/40 animate-pulse z-20" />
              <div className="absolute bottom-24 left-2 w-2.5 h-2.5 bg-[#16C7B5] rounded-full opacity-60 z-20" />

              {/* Handwritten script text accent: "Create. Innovate. Grow." */}
              <div className="absolute top-16 right-[-10px] sm:right-[-25px] z-20 hidden sm:block pointer-events-none select-none">
                <div className="font-script text-slate-100 text-2xl sm:text-3xl font-bold leading-tight rotate-[6deg] tracking-wide drop-shadow-md">
                  Create.<br />
                  Innovate.<br />
                  <span className="text-[#16C7B5]">Grow.</span>
                </div>
              </div>

              {/* Thanuka's Portrait with clean shadow and base */}
              <div className="relative z-10 w-full pt-4 flex justify-center">
                <img
                  src={portraitImg}
                  alt="Thanuka Vishal - Full-Stack & AI Developer"
                  className="w-[85%] max-w-[380px] h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] hover:scale-[1.02] transition-transform duration-500"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)'
                  }}
                />

                {/* Floating Base Pill Badge covering the bottom cut */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
                  <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#0F142D]/90 backdrop-blur-md border border-[#1F2752] shadow-xl hover:border-[#16C7B5]/50 hover:scale-105 transition-all duration-300">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs sm:text-xs font-extrabold text-white tracking-wide whitespace-nowrap">
                      Available for Opportunities
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Smooth bottom curve transition into next section */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg className="relative block w-full h-8 sm:h-12 text-[#0B0F24]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C300,90 900,90 1200,0 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>

    </section>
  );
}
