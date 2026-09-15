import React from 'react';
import { testimonials } from '../data/portfolioData';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-palette-canvas relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Curved Container matching reference */}
        <div className="curved-dark-section p-8 sm:p-14 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          
          {/* Subtle glow accent */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-palette-teal/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Peer & Faculty Feedback
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Testimonials That <br />
              <span className="text-palette-teal">Speak to My Results</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
              Endorsements from academic project mentors, executive board collaborators, and association directors.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-between space-y-4 hover:border-palette-teal/50 transition-all duration-300"
              >
                <div className="space-y-3">
                  {/* Star Rating & Score */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-palette-teal font-bold">
                      5.0
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-white/10 space-y-0.5">
                  <div className="text-sm font-bold text-white">
                    {t.author}
                  </div>
                  <div className="text-xs text-palette-teal">
                    {t.role}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {t.institution}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
