import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Layers, Rocket, CheckCircle2 } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

const steps = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Explore the problem and define the requirements.',
    detail:
      'Clarify user bottlenecks, constraints, and measurable success criteria before picking tools or writing application code.',
    artifacts: ['Problem Framing', 'Data & API Contracts', 'Information Architecture'],
    icon: Compass,
  },
  {
    num: '02',
    title: 'Create',
    desc: 'Design, plan and develop the solution.',
    detail:
      'Translate wireframes and system diagrams into modular full-stack services, clean React interfaces, or tuned computer vision pipelines.',
    artifacts: ['Interactive UI Prototypes', 'Modular Backend & Models', 'Component Systems'],
    icon: Layers,
  },
  {
    num: '03',
    title: 'Deliver',
    desc: 'Test, refine and deploy.',
    detail:
      'Validate edge cases, benchmark latency and accuracy, polish responsive behavior across viewports, and ship reliable software.',
    artifacts: ['Edge-Case Validation', 'Performance Tuning', 'Production Deployment'],
    icon: Rocket,
  },
];

export default function HowIWork() {
  const [activeStep, setActiveStep] = useState(0);
  const { terminalMode } = useTerminalMode();

  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentBg = terminalMode ? 'bg-emerald-400' : 'bg-[#24D6C4]';
  const current = steps[activeStep];

  return (
    <section
      id="approach"
      className="py-28 lg:py-36 px-5 sm:px-6 bg-[#080B14] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-[#1B2636]">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
              <span className={accentText}>03 / HOW I APPROACH A PROJECT</span>
              <span className="text-[#1B2636]">|</span>
              <span className="text-[#9BA8B8]">01 — 03</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F5F9]">
              From idea to production.
            </h2>
          </div>

          <div className="font-mono text-xs text-[#9BA8B8]">
            {terminalMode ? `phase[0${activeStep + 1}/03]` : 'Select a stage to inspect workflow'}
          </div>
        </div>

        {/* Desktop: Interactive Horizontal Process Timeline */}
        <div className="hidden md:block pt-14">
          {/* Horizontal Track + Progress Line */}
          <div className="relative mb-10">
            <div className="absolute top-6 left-0 right-0 h-px bg-[#1B2636]" />
            <motion.div
              className={`absolute top-6 left-0 h-0.5 ${accentBg}`}
              initial={false}
              animate={{
                width: `${((activeStep + 1) / steps.length) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />

            <div className="relative grid grid-cols-3 gap-8">
              {steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isCompleted = idx <= activeStep;
                const Icon = step.icon;

                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className="group text-left focus:outline-none cursor-pointer"
                  >
                    {/* Node Marker on Timeline */}
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? `${accentBg} border-transparent text-[#080B14] shadow-[0_0_24px_rgba(36,214,196,0.35)] scale-105`
                            : isCompleted
                            ? 'bg-[#101625] border-[#24D6C4]/50 text-[#24D6C4]'
                            : 'bg-[#101625] border-[#1B2636] text-[#9BA8B8] group-hover:border-[#24D6C4]/40'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`font-mono text-xs tracking-widest ${
                          isActive ? accentText : 'text-[#64748B]'
                        }`}
                      >
                        {step.num}
                      </span>
                    </div>

                    {/* Step Title & Concise Summary */}
                    <h3
                      className={`font-display text-2xl lg:text-3xl font-bold transition-colors ${
                        isActive ? 'text-[#F1F5F9]' : 'text-[#9BA8B8] group-hover:text-[#F1F5F9]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#9BA8B8] leading-relaxed pr-4">
                      {step.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Stage Inspection Bar */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 rounded-2xl border border-[#1B2636] bg-[#101625]/70 p-8 grid grid-cols-12 gap-8 items-center"
            >
              <div className="col-span-7 space-y-2">
                <div className={`font-mono text-xs uppercase tracking-widest ${accentText}`}>
                  Stage {current.num} · {current.title}
                </div>
                <p className="text-base text-[#F1F5F9] leading-relaxed">{current.detail}</p>
              </div>

              <div className="col-span-5 pl-6 border-l border-[#1B2636] space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#9BA8B8]">
                  Deliverables &amp; Focus
                </div>
                <ul className="space-y-2">
                  {current.artifacts.map((artifact) => (
                    <li
                      key={artifact}
                      className="flex items-center gap-2.5 text-sm text-[#F1F5F9]"
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${accentText}`} />
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile: Interactive Vertical Timeline */}
        <div className="md:hidden pt-10 relative pl-7 border-l border-[#1B2636] space-y-8">
          {steps.map((step, idx) => {
            const isActive = idx === activeStep;
            const Icon = step.icon;

            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(idx)}
                className="relative cursor-pointer"
              >
                {/* Vertical Timeline Node */}
                <div
                  className={`absolute -left-[41px] top-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                    isActive
                      ? `${accentBg} border-transparent text-[#080B14]`
                      : 'bg-[#101625] border-[#1B2636] text-[#9BA8B8]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className={accentText}>{step.num}</span>
                    <span className="text-[#64748B]">/</span>
                    <span className="text-[#9BA8B8]">03</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">{step.title}</h3>
                  <p className="text-sm text-[#9BA8B8] leading-relaxed">{step.desc}</p>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 p-4 rounded-xl bg-[#101625] border border-[#1B2636] space-y-3"
                    >
                      <p className="text-xs sm:text-sm text-[#F1F5F9] leading-relaxed">
                        {step.detail}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {step.artifacts.map((art) => (
                          <span
                            key={art}
                            className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-[#080B14] border border-[#1B2636] text-[#24D6C4]"
                          >
                            {art}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
