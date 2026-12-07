import React from 'react';
import { motion } from 'framer-motion';
import { useTerminalMode } from '../context/TerminalModeContext';

const quickFacts = [
  {
    code: 'EDU',
    value: 'UoP Computer Science',
    detail: 'BSc (Hons) · University of Peradeniya',
  },
  {
    code: 'FOCUS',
    value: 'Full-Stack & AI/CV',
    detail: 'MERN, Python, OpenCV & UI Systems',
  },
  {
    code: 'BENCHMARK',
    value: '90%+ OMR Accuracy',
    detail: 'Verified Sheet-Music-to-MIDI Pipeline',
  },
  {
    code: 'IMPACT',
    value: '80% Faster Check-in',
    detail: 'LuminaLearn Production Architecture',
  },
];

export default function ProofStrip() {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';

  return (
    <section
      aria-label="Quick facts"
      className="relative border-y border-[#1B2636] bg-[#0B101D] py-10 px-5 sm:px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#1B2636]">
        {quickFacts.map((fact, idx) => (
          <motion.div
            key={fact.code}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: idx * 0.07 }}
            className="lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-1.5"
          >
            <div className={`font-mono text-[11px] uppercase tracking-widest ${accentText}`}>
              {fact.code}
            </div>
            <div className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F1F5F9]">
              {fact.value}
            </div>
            <div className="text-sm text-[#9BA8B8] leading-snug">
              {fact.detail}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
