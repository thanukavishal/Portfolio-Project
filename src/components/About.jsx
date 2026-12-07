import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function About() {
  const { terminalMode } = useTerminalMode();
  const accent = terminalMode ? 'text-emerald-400' : 'text-cyan-400';

  return (
    <section id="about" className="py-24 px-6 bg-[#050713]/60 border-y border-white/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Personal Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-5"
        >
          <p className={`font-mono text-xs uppercase tracking-widest ${accent}`}>
            05 / about
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Engineering with a designer’s eye.
          </h2>
          <p className="text-slate-300 leading-relaxed">
            I’m <span className="text-white font-medium">{personalInfo.name}</span>, a Computer Science undergraduate at the{' '}
            <span className="text-white font-medium">{personalInfo.university}</span>. I enjoy bridging the gap between
            intelligent backend systems—like computer vision and AI pipelines—and clean, intuitive interfaces.
          </p>
          <p className="text-slate-400 leading-relaxed text-sm">
            Whether it’s leading student tech initiatives or shipping full-stack web apps, I care about clarity,
            performance, and building things people genuinely enjoy using.
          </p>
        </motion.div>

        {/* Right: Terminal / IDE Photo Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <div className="group rounded-2xl border border-white/15 bg-[#0A0E24] overflow-hidden shadow-2xl">
            {/* IDE Window Header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {terminalMode ? 'whoami.jpg' : 'thanuka.tsx'}
              </span>
              <span className="font-mono text-[10px] text-slate-500">UTF-8</span>
            </div>

            {/* Photo with Duotone-to-Color Hover Reveal */}
            <div className="relative aspect-[4/4] overflow-hidden bg-[#080B1A]">
              <img
                src={personalInfo.portraitImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
              />
              <div
                className={`pointer-events-none absolute inset-0 mix-blend-color opacity-35 group-hover:opacity-0 transition-opacity duration-500 ${
                  terminalMode ? 'bg-emerald-500' : 'bg-cyan-500'
                }`}
              />
            </div>

            {/* Mono Metadata Footer */}
            <div className="px-4 py-3 border-t border-white/10 bg-[#080B1A] font-mono text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>
                role: <span className="text-slate-200">"Full-Stack &amp; AI"</span>
              </span>
              <span>
                status: <span className={accent}>"Open to work"</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
