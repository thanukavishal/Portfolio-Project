import React from 'react';
import { motion } from 'framer-motion';
import { Download, Users, Briefcase, GraduationCapIcon } from 'lucide-react';
import WhyHireMe from './WhyHireMe';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function Experience({ experiences: propExperiences }) {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-cyan-400';

  const defaultTimelineItems = [
    {
      id: 1,
      title: 'Jenesais (Pvt) Ltd — Designer',
      subtitle: '2025 — Present',
      description: 'Freelance UI/UX work with a focus on research and design thinking.',
      icon: Briefcase,
    },
    {
      id: 2,
      title: 'University of Peradeniya',
      subtitle: 'BSc (Hons) Computer Science (2023 — Present)',
      description: 'Studying AI, Advanced Algorithms, and Software Engineering.',
      icon: GraduationCapIcon,
    },
    {
      id: 3,
      title: 'Head of Social Media',
      subtitle: 'Vibhava Social (2024 — 2025)',
      description: 'Spearheaded digital strategy, growing the platform through creative campaigns.',
      icon: Users,
    },
  ];

  const iconOptions = [Briefcase, GraduationCapIcon, Users];

  const timelineItems =
    propExperiences && propExperiences.length > 0
      ? propExperiences.map((item, idx) => ({
          id: item._id || item.id || idx,
          title: item.role ? `${item.organization} — ${item.role}` : item.organization,
          subtitle: item.period,
          description: item.description,
          icon: iconOptions[idx % iconOptions.length],
        }))
      : defaultTimelineItems;

  return (
    <section id="experience" className="py-24 px-6 bg-[#080B1A] border-t border-white/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Journey So Far Timeline */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-2">
            <p className={`font-mono text-xs uppercase tracking-widest ${accentText}`}>
              04 / experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Journey So Far.
            </h2>
            <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
              A blend of industry work, academic foundations, and student leadership.
            </p>

            <div className="pt-3">
              <a
                href="./assets/Thanuka_Vishal_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 transition-colors"
              >
                <span>View Full Resume</span>
                <Download className={`w-3.5 h-3.5 ${accentText}`} />
              </a>
            </div>
          </div>

          <div className="relative pl-6 border-l border-white/10 space-y-8">
            {timelineItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative flex items-start gap-4 group"
                >
                  <div
                    className={`-ml-[38px] w-7 h-7 rounded-full bg-[#080B1A] border border-white/20 ${accentText} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <div className={`font-mono text-xs ${accentText}`}>{item.subtitle}</div>
                    <p className="text-sm text-slate-400 leading-relaxed pt-0.5">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right: Why Hire Me */}
        <div className="lg:col-span-5">
          <WhyHireMe />
        </div>
      </div>
    </section>
  );
}
