import React from 'react';
import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Users, Compass, ArrowUpRight } from 'lucide-react';
import { experienceData, technicalFocusData } from '../data/portfolioData';
import { useTerminalMode } from '../context/TerminalModeContext';

function pickIcon(item, idx) {
  const text = `${item.organization || ''} ${item.role || ''} ${item.type || ''}`.toLowerCase();
  if (text.includes('peradeniya') && text.includes('bsc')) return GraduationCap;
  if (text.includes('leo') || text.includes('vibhava') || text.includes('lead')) return Users;
  return [Briefcase, GraduationCap, Users][idx % 3];
}

export default function Experience({ experiences: propExperiences }) {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';
  const accentBg = terminalMode ? 'bg-emerald-400' : 'bg-[#24D6C4]';

  const rawItems =
    propExperiences && propExperiences.length > 0 ? propExperiences : experienceData;

  const timelineItems = rawItems.map((item, idx) => ({
    id: item._id || item.id || `${item.organization}-${idx}`,
    organization: item.organization,
    role: item.role,
    period: item.period,
    type: item.type || (idx === 1 ? 'Education' : 'Experience'),
    description: item.description,
    icon: pickIcon(item, idx),
  }));

  return (
    <section
      id="experience"
      className="py-28 lg:py-36 px-5 sm:px-6 bg-[#0B101D] border-y border-[#1B2636] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
        {/* Left 7 Cols: Scroll-Driven Experience & Education Timeline */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accentText}`}>
              04 / experience &amp; education
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F5F9]">
              Journey So Far.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA8B8] max-w-xl leading-relaxed">
              Academic foundations in Computer Science paired with hands-on product design and
              university leadership.
            </p>

            <div className="pt-2">
              <a
                href="./assets/Thanuka_Vishal_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-medium text-[#F1F5F9] bg-[#101625] hover:border-[#24D6C4]/50 border border-[#1B2636] transition-colors"
              >
                <span>View Full Resume (PDF)</span>
                <Download className={`w-3.5 h-3.5 ${accentText}`} />
              </a>
            </div>
          </div>

          {/* Progressive Scroll-Reveal Timeline */}
          <div className="relative pl-7 sm:pl-9 border-l border-[#1B2636] space-y-10">
            {timelineItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative group"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-[41px] sm:-left-[49px] top-1 w-7 h-7 rounded-full bg-[#080B14] border border-[#1B2636] group-hover:border-[#24D6C4] ${accentText} flex items-center justify-center transition-colors`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  {/* Prominent Date & Organization */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-[#101625] border border-[#1B2636] text-[#24D6C4]">
                      {item.period}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#64748B]">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F1F5F9] tracking-tight mt-2">
                    {item.organization}
                  </h3>

                  {item.role && (
                    <div className="font-sans text-sm sm:text-base font-medium text-[#F1F5F9]/85 mt-0.5">
                      {item.role}
                    </div>
                  )}

                  <p className="text-sm sm:text-base text-[#9BA8B8] leading-relaxed mt-2.5">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Cols: Technical Interests, Strongest Skills & Current Focus */}
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 lg:sticky lg:top-28 rounded-2xl bg-[#101625] border border-[#1B2636] p-6 sm:p-8 space-y-7"
        >
          {/* Current Focus */}
          <div className="space-y-2.5 pb-6 border-b border-[#1B2636]">
            <div className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${accentText}`}>
              <Compass className="w-3.5 h-3.5" />
              <span>Current Focus</span>
            </div>
            <p className="font-display text-lg sm:text-xl font-semibold text-[#F1F5F9] leading-snug">
              {technicalFocusData.currentFocus}
            </p>
          </div>

          {/* Technical Interests */}
          <div className="space-y-3 pb-6 border-b border-[#1B2636]">
            <div className="font-mono text-xs uppercase tracking-widest text-[#9BA8B8]">
              Technical Interests
            </div>
            <ul className="space-y-2.5">
              {technicalFocusData.interests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-start gap-2.5 text-sm text-[#F1F5F9]"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${accentBg} mt-2 shrink-0`} />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Strongest Skills Grouped */}
          <div className="space-y-5">
            <div className="font-mono text-xs uppercase tracking-widest text-[#9BA8B8]">
              Strongest Skills &amp; Stack
            </div>

            {technicalFocusData.skillGroups.map((group) => (
              <div key={group.label} className="space-y-2">
                <div className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider">
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#080B14] border border-[#1B2636] text-[#F1F5F9]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#1B2636]">
            <a
              href="#contact"
              className={`inline-flex items-center gap-1.5 font-mono text-xs ${accentText} hover:underline`}
            >
              <span>Discuss an internship or engineering role</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
