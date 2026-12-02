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
    <section className="py-20 lg:py-24 bg-[#080B1A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Deep Midnight Curved Container matching Theme */}
        <div
          className="relative rounded-[28px] sm:rounded-[36px] bg-[#0F142D] border border-[#1F2752] text-white p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#16C7B5]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Heading and Carousel Controls (lg:col-span-5) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2">
                <span className="text-xs font-bold text-[#16C7B5] uppercase tracking-wider">
                  Testimonials
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                What People Say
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
