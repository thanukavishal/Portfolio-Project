import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function About() {
  const { terminalMode } = useTerminalMode();
  const accent = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';

  return (
    <section
      id="about"
      className="py-28 lg:py-36 px-5 sm:px-6 bg-[#080B14] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left 7 Cols: Editorial Story */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6"
        >
          <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accent}`}>
            05 / about
          </p>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F5F9] leading-[1.08]">
            Engineering with a designer’s eye.
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#9BA8B8] leading-relaxed">
            <p>
              I’m <span className="text-[#F1F5F9] font-medium">{personalInfo.name}</span>, a Computer
              Science undergraduate at the{' '}
              <span className="text-[#F1F5F9] font-medium">{personalInfo.university}</span>. My work
              sits at the intersection of solid backend engineering—like REST APIs and OpenCV computer
              vision pipelines—and intentional, human-centered interfaces.
            </p>
            <p>
              Beyond coursework and code, leading the{' '}
              <span className="text-[#F1F5F9] font-medium">Leo Club of UoP</span> as Vice President
              and directing visual design for university publications taught me how to turn ambiguous
              ideas into clear execution with real teams.
            </p>
          </div>

          {/* Crisp Inline Metadata */}
          <div className="pt-6 border-t border-[#1B2636] grid grid-cols-2 sm:grid-cols-3 gap-6 font-mono text-xs">
            <div>
              <div className="text-[#64748B] uppercase">Location</div>
              <div className="text-[#F1F5F9] mt-1">{personalInfo.location}</div>
            </div>
            <div>
              <div className="text-[#64748B] uppercase">Degree</div>
              <div className="text-[#F1F5F9] mt-1">BSc (Hons) CS</div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-[#64748B] uppercase">Availability</div>
              <div className={`${accent} mt-1`}>Internships &amp; Teams</div>
            </div>
          </div>
        </motion.div>

        {/* Right 5 Cols: Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <div className="group rounded-2xl border border-[#1B2636] bg-[#101625] overflow-hidden shadow-2xl">
            {/* Minimal Technical Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1B2636] bg-[#0B101D]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1B2636]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#1B2636]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#24D6C4]" />
              </div>
              <span className="font-mono text-[11px] text-[#9BA8B8]">
                {terminalMode ? 'whoami.png' : 'thanuka_vishal.portrait'}
              </span>
              <span className="font-mono text-[10px] text-[#64748B]">UoP · LK</span>
            </div>

            {/* Portrait */}
            <div className="relative aspect-[4/4.2] overflow-hidden bg-[#080B14]">
              <img
                src={personalInfo.portraitImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
              />
              <div
                className={`pointer-events-none absolute inset-0 mix-blend-color opacity-25 group-hover:opacity-0 transition-opacity duration-700 ${
                  terminalMode ? 'bg-emerald-500' : 'bg-[#24D6C4]'
                }`}
              />
            </div>

            {/* Mono Footer */}
            <div className="px-4 py-3 border-t border-[#1B2636] bg-[#0B101D] font-mono text-[11px] text-[#9BA8B8] flex items-center justify-between gap-2">
              <span>
                focus: <span className="text-[#F1F5F9]">Full-Stack &amp; CV</span>
              </span>
              <span className={accent}>Kandy, Sri Lanka</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
