import React, { useState, useEffect } from 'react';
import { testimonials as defaultTestimonials } from '../data/portfolioData';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

export default function Testimonials({ testimonials: propTestimonials }) {
  const testimonials =
    propTestimonials && propTestimonials.length > 0 ? propTestimonials : defaultTestimonials;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatically advance to the next testimonial every 5 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 px-6 bg-[#080B1A] relative">
      <div className="max-w-6xl mx-auto">
        <div
          className="relative rounded-3xl bg-white/[0.02] border border-white/10 text-white p-8 sm:p-12 lg:p-14 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
                06 / testimonials
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                What People Say.
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
                Kind words from clients, colleagues and teammates.
              </p>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-3 pt-3">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#16C7B5] text-white hover:text-[#080B1A] flex items-center justify-center border border-white/10 transition-all duration-200 cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#16C7B5] text-white hover:text-[#080B1A] flex items-center justify-center border border-white/10 transition-all duration-200 cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Indicator Dots */}
                <div className="flex items-center gap-1.5 ml-3">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentIndex === idx ? 'w-6 bg-[#16C7B5]' : 'w-2 bg-white/20 hover:bg-white/40'
                        }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Quote Text & Author (lg:col-span-7) */}
            <div className="lg:col-span-7 relative min-h-[220px] flex flex-col justify-center">

              {/* Giant Watermark Quote Icon */}
              <div className="absolute -top-10 -right-2 text-white/5 pointer-events-none select-none">
                <Quote className="w-32 h-32 rotate-180" />
              </div>

              <div key={currentIndex} className="space-y-6 relative z-10 animate-fade-in">

                {/* Quote Text */}
                <p className="text-base sm:text-xl lg:text-2xl font-medium text-slate-100 leading-relaxed italic">
                  "{current.quote}"
                </p>

                {/* Author Avatar & Role */}
                <div className="flex items-center gap-3.5 pt-2">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#16C7B5] shadow-sm"
                  />
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-white">
                      {current.author}
                    </div>
                    <div className="text-xs text-[#16C7B5] font-medium">
                      {current.role}
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
