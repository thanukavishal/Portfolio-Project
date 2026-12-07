import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials as defaultTestimonials } from '../data/portfolioData';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function Testimonials({ testimonials: propTestimonials }) {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';

  // Prefer genuine named endorsements; avoid artificial placeholder carousels
  const source =
    propTestimonials && propTestimonials.length > 0 ? propTestimonials : defaultTestimonials;
  const featuredQuote = source[0];

  if (!featuredQuote) return null;

  return (
    <section className="py-28 lg:py-32 px-5 sm:px-6 bg-[#0B101D] border-y border-[#1B2636] relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        {/* Subtle Oversized Editorial Quote Watermark */}
        <Quote
          className="hidden sm:block absolute -top-6 right-0 w-28 h-28 text-[#1B2636]/70 rotate-180 pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 space-y-8"
        >
          <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accentText}`}>
            06 / recognition
          </p>

          <blockquote className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#F1F5F9] leading-[1.28] tracking-tight">
            “{featuredQuote.quote}”
          </blockquote>

          <div className="pt-6 border-t border-[#1B2636] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {featuredQuote.avatar && (
                <img
                  src={featuredQuote.avatar}
                  alt={featuredQuote.author}
                  className="w-12 h-12 rounded-full object-cover border border-[#24D6C4]/60"
                />
              )}
              <div>
                <div className="font-display text-base sm:text-lg font-semibold text-[#F1F5F9]">
                  {featuredQuote.author}
                </div>
                <div className="font-mono text-xs text-[#9BA8B8]">
                  {featuredQuote.role}
                  {featuredQuote.institution ? ` · ${featuredQuote.institution}` : ''}
                </div>
              </div>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-widest text-[#64748B]">
              Verified Collaborator Endorsement
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
