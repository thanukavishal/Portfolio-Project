import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Palette, Brush } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function Services({ onSelectService, services: propServices }) {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-cyan-400';
  const accentBg = terminalMode ? 'bg-emerald-400' : 'bg-cyan-400';
  const accentBorderHover = terminalMode ? 'hover:border-emerald-400/40' : 'hover:border-cyan-400/40';

  const defaultServices = [
    {
      id: 'fullstack',
      title: 'Full-Stack Web Development',
      description:
        'Architecting end-to-end responsive web applications with modern React frontends, resilient REST APIs, and optimized databases.',
      icon: Code2,
      categoryFilter: 'Web Development',
    },
    {
      id: 'uiux-design',
      title: 'UI/UX & Design Solutions',
      description:
        'Designing clean, accessible user interfaces, component systems, and interactive prototypes that feel effortless to use.',
      icon: Palette,
      categoryFilter: 'UI / UX',
    },
    {
      id: 'graphicdesign',
      title: 'Brand & Visual Design',
      description:
        'Crafting cohesive visual identities, product graphics, and digital assets that communicate clearly and stand out.',
      icon: Brush,
      categoryFilter: 'Graphic Design',
    },
  ];

  const iconList = [Code2, Palette, Brush];
  const services = (propServices && propServices.length > 0 ? propServices : defaultServices).map(
    (s, idx) => ({
      ...s,
      icon: s.icon || iconList[idx % iconList.length],
    })
  );

  const handleExplore = (filter) => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (onSelectService) {
      onSelectService(filter);
    }
  };

  return (
    <section id="services" className="py-24 px-6 bg-[#080B1A] relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className={`font-mono text-xs uppercase tracking-widest ${accentText}`}>
              01 / services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              What I Do Best.
            </h2>
            <p className="text-sm text-slate-400 max-w-xl">
              High-craft engineering and design to help build, refine, and ship modern digital products.
            </p>
          </div>

          <button
            onClick={() => handleExplore('All')}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium text-slate-200 bg-white/[0.03] border border-white/15 ${accentBorderHover} hover:text-white transition-all self-start md:self-auto`}
          >
            <span>Explore work</span>
            <ArrowRight className={`w-3.5 h-3.5 ${accentText}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => handleExplore(service.categoryFilter)}
                className={`group rounded-2xl p-6 border border-white/10 bg-white/[0.02] ${accentBorderHover} hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between cursor-pointer`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 ${accentText} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-500">
                    {terminalMode ? `0${idx + 1}.view()` : 'View projects'}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white/5 group-hover:${accentBg} text-slate-300 group-hover:text-[#080B1A] flex items-center justify-center transition-colors`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
