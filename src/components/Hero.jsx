import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function Hero({ onNavigateProjects }) {
  const { terminalMode } = useTerminalMode();

  const accentText = terminalMode ? 'text-emerald-400' : 'text-cyan-400';
  const accentGlow = terminalMode
    ? 'from-emerald-500/20 via-emerald-500/5 to-transparent'
    : 'from-cyan-500/20 via-cyan-500/5 to-transparent';

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-6 overflow-hidden bg-[#080B1A]">
      {/* Subtle radial spotlight behind centerpiece */}
      <div
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gradient-radial ${accentGlow} blur-3xl opacity-60`}
        aria-hidden="true"
      />

      {/* Top micro-metadata */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between text-xs font-mono text-slate-400">
        <span>{terminalMode ? '$ role --current' : 'Full-Stack & AI Developer'}</span>
        <span className="inline-flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full animate-pulse ${terminalMode ? 'bg-emerald-400' : 'bg-cyan-400'}`} />
          <span>Open to internships &amp; freelance</span>
        </span>
      </div>

      {/* Centerpiece: Split thesis + Geometric TV Monogram */}
      <div className="max-w-6xl w-full mx-auto my-auto py-12 grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center md:text-left"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            I design it.
          </h1>
        </motion.div>

        {/* Center Geometric Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <div
            className={`relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl border flex items-center justify-center bg-white/[0.02] backdrop-blur-sm transition-colors duration-500 ${
              terminalMode ? 'border-emerald-400/30' : 'border-white/10'
            }`}
          >
            {/* Subtle corner ticks */}
            <span className={`absolute top-2 left-2 w-2 h-2 border-t border-l ${terminalMode ? 'border-emerald-400' : 'border-cyan-400'}`} />
            <span className={`absolute top-2 right-2 w-2 h-2 border-t border-r ${terminalMode ? 'border-emerald-400' : 'border-cyan-400'}`} />
            <span className={`absolute bottom-2 left-2 w-2 h-2 border-b border-l ${terminalMode ? 'border-emerald-400' : 'border-cyan-400'}`} />
            <span className={`absolute bottom-2 right-2 w-2 h-2 border-b border-r ${terminalMode ? 'border-emerald-400' : 'border-cyan-400'}`} />

            <div className="flex flex-col items-center justify-center p-6">
              <img
                src="/assets/Thanuka_Vishal_logo_transparent.png"
                alt="Thanuka Vishal Logo"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none drop-shadow-[0_0_24px_rgba(34,211,238,0.18)]"
              />
              <p className={`mt-2 font-mono text-[11px] tracking-widest uppercase ${accentText}`}>
                {terminalMode ? 'sys.online' : 'model → ui'}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-center md:text-right"
        >
          <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            I build it.
          </p>
        </motion.div>
      </div>

      {/* Bottom Bar: Bio + Scroll Cue + CTAs */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-3 items-end gap-6">
        <div className="text-sm text-slate-400 leading-relaxed max-w-sm">
          <p className="text-slate-200">
            I build AI-powered products and full-stack web apps, from the model to the interface.
          </p>
          <p className="mt-1.5 font-mono text-xs text-slate-500">
            CS Undergraduate · University of Peradeniya
          </p>
        </div>

        <div className="flex flex-col items-center justify-center order-last md:order-none">
          <span className={`font-mono text-lg font-medium ${accentText}`}>000°</span>
          <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
            <ArrowDown className="w-3 h-3 animate-bounce" />
            {terminalMode ? '01 / scroll' : 'Scroll to explore'}
          </span>
        </div>

        <div className="flex items-center md:justify-end gap-3">
          <button
            onClick={onNavigateProjects}
            className="px-4 py-2 rounded-full text-xs font-medium border border-white/15 text-slate-200 hover:text-white hover:border-white/35 transition-colors"
          >
            View work
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-medium bg-white text-[#080B1A] hover:bg-slate-100 transition-colors"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
