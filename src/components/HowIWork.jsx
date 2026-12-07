import React from 'react';
import { motion } from 'framer-motion';
import { useTerminalMode } from '../context/TerminalModeContext';

const steps = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Break down the problem, user flow, and data constraints before writing a single line of code.',
  },
  {
    num: '02',
    title: 'Build',
    desc: 'Architect clean full-stack systems—pairing responsive React interfaces with resilient APIs and AI models.',
  },
  {
    num: '03',
    title: 'Ship',
    desc: 'Test edge cases, optimize performance, and deploy production-ready software with measurable impact.',
  },
];

export default function HowIWork() {
  const { terminalMode } = useTerminalMode();
  const accent = terminalMode ? 'text-emerald-400' : 'text-cyan-400';

  return (
    <section className="py-24 px-6 bg-[#080B1A]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className={`font-mono text-xs uppercase tracking-widest ${accent}`}>
            03 / how i work
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
            From idea to production.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-colors"
            >
              <span className={`font-mono text-xs ${accent}`}>{step.num}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
