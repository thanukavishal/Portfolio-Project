import React from 'react';
import { motion } from 'framer-motion';
import { useTerminalMode } from '../context/TerminalModeContext';

const stats = [
  { value: '12+', label: 'Projects shipped' },
  { value: '4+', label: 'Years coding' },
  { value: '10+', label: 'Core technologies' },
  { value: '100%', label: 'End-to-end ownership' },
];

export default function ProofStrip() {
  const { terminalMode } = useTerminalMode();

  return (
    <section className="border-y border-white/10 bg-[#050713]/70 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="space-y-1"
          >
            <div
              className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                terminalMode ? 'text-emerald-400' : 'text-white'
              }`}
            >
              {stat.value}
            </div>
            <div className="font-mono text-xs text-slate-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
