import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Download } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onNavigateProjects }) {
  const { terminalMode } = useTerminalMode();

  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentBg = terminalMode ? 'bg-emerald-400' : 'bg-[#24D6C4]';
  const accentBorder = terminalMode ? 'border-emerald-400/40' : 'border-[#24D6C4]/40';

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-12 px-5 sm:px-6 overflow-hidden bg-[#080B14]"
    >
      {/* Signature Technical Grid + Geometric TV-angle Background */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-35" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-tv-pattern opacity-45" aria-hidden="true" />

      {/* Subtle Radial Vignette & Accent Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(36,214,196,0.10),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,22,37,0.9),#080B14_75%)]"
        aria-hidden="true"
      />

      {/* Signature Connecting Geometric Lines SVG (derived from TV angular geometry) */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.path
          d="M 120 140 L 540 140 L 660 280 L 1320 280"
          stroke={terminalMode ? '#34D399' : '#24D6C4'}
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.path
          d="M 980 80 L 980 540 L 1120 680 L 1400 680"
          stroke="#1B2636"
          strokeWidth="1.25"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
        />
        <circle cx="660" cy="280" r="3" fill={terminalMode ? '#34D399' : '#24D6C4'} />
        <circle cx="980" cy="540" r="3" fill="#24D6C4" fillOpacity="0.6" />
      </svg>

      {/* Top Micro-Telemetry Bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#9BA8B8]"
      >
        <div className="flex items-center gap-3">
          <span className={accentText}>00 / INTRO</span>
          <span className="text-[#1B2636]">|</span>
          <span>{terminalMode ? '$ whoami --thanuka' : 'Kandy, Sri Lanka · UoP CS'}</span>
        </div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101625]/90 border border-[#1B2636]">
          <span className={`w-2 h-2 rounded-full animate-pulse ${accentBg}`} />
          <span className="text-[#F1F5F9]">Open to SWE Internships &amp; Collaborations</span>
        </span>
      </motion.div>

      {/* Main Art-Directed Composition */}
      <div className="relative z-10 max-w-6xl w-full mx-auto my-auto py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left 8 Columns: Kinetic Editorial Typography */}
        <div className="lg:col-span-8 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#9BA8B8]"
          >
            <span className={`w-6 h-px ${accentBg}`} />
            <span>{personalInfo.name} — Software Engineer &amp; Designer</span>
          </motion.div>

          {/* Staggered Kinetic Headline */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.03em] text-[#F1F5F9] leading-[1.03]">
            <motion.span
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Designing interfaces.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block mt-1"
            >
              Engineering{' '}
              <span className={accentText}>
                {terminalMode ? 'production_systems()' : 'intelligent systems.'}
              </span>
            </motion.span>
          </h1>

          {/* Sequential Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#9BA8B8] leading-relaxed max-w-2xl"
          >
            Computer Science undergraduate at the{' '}
            <span className="text-[#F1F5F9] font-medium">{personalInfo.university}</span> building
            full-stack web platforms and computer vision pipelines—bridging algorithmic rigor with
            deliberate visual craft from prototype to production.
          </motion.p>

          {/* Sequential CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <button
              onClick={onNavigateProjects}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                terminalMode
                  ? 'bg-emerald-400 text-[#080B14] hover:bg-emerald-300'
                  : 'bg-[#24D6C4] text-[#080B14] hover:bg-[#4AE8D8] shadow-[0_12px_30px_-10px_rgba(36,214,196,0.45)]'
              }`}
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-[#1B2636] bg-[#101625]/70 text-[#F1F5F9] hover:border-[#24D6C4]/50 hover:text-white transition-colors"
            >
              <span>Start a Conversation</span>
            </a>

            <a
              href="./assets/Thanuka_Vishal_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-mono text-[#9BA8B8] hover:text-[#24D6C4] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume / CV</span>
            </a>
          </motion.div>
        </div>

        {/* Right 4 Columns: Signature TV Monogram Blueprint Instrument */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[320px] rounded-2xl border border-[#1B2636] bg-[#101625]/80 backdrop-blur-md p-6 overflow-hidden group">
            {/* Corner Calibration Ticks */}
            <span className={`absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l ${accentBorder}`} />
            <span className={`absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r ${accentBorder}`} />
            <span className={`absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l ${accentBorder}`} />
            <span className={`absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r ${accentBorder}`} />

            {/* Subtle background grid inside emblem */}
            <div className="pointer-events-none absolute inset-0 bg-tech-dots opacity-35" aria-hidden="true" />

            {/* Header Telemetry */}
            <div className="relative flex items-center justify-between font-mono text-[10px] text-[#9BA8B8] pb-4 border-b border-[#1B2636]">
              <span>TV // IDENTITY</span>
              <span className={accentText}>{terminalMode ? 'SYS.ACTIVE' : 'MODEL → UI'}</span>
            </div>

            {/* Centerpiece TV Monogram */}
            <div className="relative py-8 flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center">
                <div
                  className={`absolute inset-0 rounded-full blur-2xl opacity-25 group-hover:opacity-40 transition-opacity duration-500 ${accentBg}`}
                />
                <img
                  src="/assets/Thanuka_Vishal_logo_transparent.png"
                  alt="Thanuka Vishal TV Monogram"
                  className="relative w-28 h-28 object-contain select-none group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-4 font-mono text-[11px] tracking-[0.2em] uppercase text-[#9BA8B8]">
                Design · Code · Vision
              </div>
            </div>

            {/* Bottom Architecture Stack Spec */}
            <div className="relative pt-4 border-t border-[#1B2636] grid grid-cols-2 gap-3 font-mono text-[11px]">
              <div>
                <div className="text-[#64748B] text-[10px] uppercase">Stack</div>
                <div className="text-[#F1F5F9] mt-0.5">MERN + Python</div>
              </div>
              <div className="text-right">
                <div className="text-[#64748B] text-[10px] uppercase">Focus</div>
                <div className={`${accentText} mt-0.5`}>Full-Stack &amp; CV</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Anchor */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between pt-4 border-t border-[#1B2636]/70"
      >
        <div className="font-mono text-xs text-[#9BA8B8] hidden sm:block">
          {terminalMode ? 'scroll(01 -> 07)' : 'Selected Work · Capabilities · Process'}
        </div>
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            onNavigateProjects && onNavigateProjects();
          }}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#9BA8B8] hover:text-[#24D6C4] transition-colors mx-auto sm:mx-0"
        >
          <span>{terminalMode ? '01 / inspect_work' : 'Scroll to Selected Work'}</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#24D6C4]" />
        </a>
      </motion.div>
    </section>
  );
}
