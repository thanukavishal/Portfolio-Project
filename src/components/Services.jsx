import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Code2, Cpu, Palette } from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { useTerminalMode } from '../context/TerminalModeContext';

const iconById = {
  fullstack: Code2,
  aivision: Cpu,
  uiux: Palette,
};

export default function Services({ onSelectService, services: propServices }) {
  const { terminalMode } = useTerminalMode();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentBg = terminalMode ? 'bg-emerald-400' : 'bg-[#24D6C4]';

  const capabilities = (propServices && propServices.length > 0 ? propServices : servicesData).map(
    (s, idx) => {
      const fallback = servicesData[idx % servicesData.length];
      return {
        ...fallback,
        ...s,
        num: s.num || `0${idx + 1}`,
        tags: s.tags && s.tags.length > 0 ? s.tags : fallback.tags,
        mockupImg: s.mockupImg || fallback.mockupImg,
        deliverables: s.deliverables || fallback.deliverables,
        categoryFilter: s.categoryFilter || fallback.categoryFilter,
        icon: iconById[s.id] || fallback.icon || Code2,
      };
    }
  );

  const previewIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeCapability = capabilities[previewIndex] || capabilities[0];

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
    <section
      id="capabilities"
      className="py-28 lg:py-36 px-5 sm:px-6 bg-[#0B101D] border-y border-[#1B2636] relative overflow-hidden"
    >
      {/* Subtle Background Dot Matrix */}
      <div className="pointer-events-none absolute inset-0 bg-tech-dots opacity-20" aria-hidden="true" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#1B2636]">
          <div className="space-y-3 max-w-2xl">
            <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accentText}`}>
              02 / capabilities
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F5F9]">
              What I Work On.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA8B8] leading-relaxed">
              Core engineering and product design disciplines I bring to software engineering teams,
              internships, and technical builds.
            </p>
          </div>

          <div className="font-mono text-xs text-[#9BA8B8] hidden md:block">
            {terminalMode ? 'hover(row) -> preview()' : 'Hover or select a capability to preview'}
          </div>
        </div>

        {/* Editorial Rows + Live Hover Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4 items-start">
          {/* Left 8 Cols: Numbered Editorial Rows (NO conventional cards) */}
          <div className="lg:col-span-8 divide-y divide-[#1B2636]">
            {capabilities.map((cap, idx) => {
              const isSelected = previewIndex === idx;
              const Icon = cap.icon;

              return (
                <motion.div
                  key={cap.id || idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  onMouseEnter={() => {
                    setHoveredIndex(idx);
                    setActiveIndex(idx);
                  }}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group py-8 sm:py-10 transition-colors cursor-pointer ${
                    isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {/* Large Numbered Left Anchor */}
                    <div className="md:col-span-5 flex items-start gap-4">
                      <span
                        className={`font-display text-4xl sm:text-5xl font-bold tracking-tighter leading-none transition-colors ${
                          isSelected ? accentText : 'text-[#1B2636] group-hover:text-[#9BA8B8]'
                        }`}
                      >
                        {cap.num}
                      </span>
                      <div className="space-y-1.5 pt-1">
                        <div className="font-mono text-[11px] uppercase tracking-widest text-[#9BA8B8]">
                          {cap.category}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F1F5F9] group-hover:text-white transition-colors">
                          {cap.title}
                        </h3>
                      </div>
                    </div>

                    {/* Right Explanation & Technologies */}
                    <div className="md:col-span-7 space-y-4">
                      <p className="text-sm sm:text-base text-[#9BA8B8] leading-relaxed">
                        {cap.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        {cap.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                              isSelected
                                ? 'bg-[#101625] border-[#24D6C4]/35 text-[#F1F5F9]'
                                : 'bg-[#080B14]/70 border-[#1B2636] text-[#9BA8B8]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Mobile Inline Visual Preview (visible below lg when selected) */}
                      {isSelected && (
                        <div className="lg:hidden mt-4 rounded-xl border border-[#1B2636] bg-[#101625] overflow-hidden">
                          <div className="relative h-40 overflow-hidden">
                            <img
                              src={cap.mockupImg}
                              alt={cap.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#101625] via-[#101625]/30 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                              <span className="font-mono text-[11px] text-[#24D6C4]">
                                {cap.deliverables?.[0]}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleExplore(cap.categoryFilter);
                                }}
                                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F1F5F9]"
                              >
                                <span>Related work</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right 4 Cols: Sticky Hover Visual Preview Panel (Desktop) */}
          <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 pt-8">
            <AnimatePresence mode="wait">
              {activeCapability && (
                <motion.div
                  key={activeCapability.id || previewIndex}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-2xl border border-[#1B2636] bg-[#101625] overflow-hidden shadow-2xl"
                >
                  {/* Visual Mockup */}
                  <div className="relative aspect-[16/10] bg-[#080B14] overflow-hidden">
                    <img
                      src={activeCapability.mockupImg}
                      alt={activeCapability.title}
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101625] via-[#101625]/35 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#080B14]/85 border border-[#1B2636] font-mono text-[10px] text-[#24D6C4]">
                      CAPABILITY // {activeCapability.num}
                    </div>
                  </div>

                  {/* Preview Details */}
                  <div className="p-6 space-y-5">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-[#9BA8B8]">
                        {activeCapability.category}
                      </div>
                      <h4 className="font-display text-xl font-semibold text-[#F1F5F9] mt-1">
                        {activeCapability.title}
                      </h4>
                    </div>

                    {activeCapability.deliverables && (
                      <div className="space-y-2 pt-3 border-t border-[#1B2636]">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#64748B]">
                          Key Outputs
                        </div>
                        <ul className="space-y-1.5">
                          {activeCapability.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs text-[#F1F5F9]"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${accentBg}`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleExplore(activeCapability.categoryFilter)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#080B14] border border-[#1B2636] hover:border-[#24D6C4]/50 text-xs font-mono text-[#F1F5F9] transition-colors cursor-pointer"
                    >
                      <span>View matching projects</span>
                      <ArrowUpRight className={`w-4 h-4 ${accentText}`} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
