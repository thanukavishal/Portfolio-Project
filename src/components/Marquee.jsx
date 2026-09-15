import React from 'react';
import { marqueeItems } from '../data/portfolioData';
import { Sparkles } from 'lucide-react';

export default function Marquee() {
  return (
    <div className="bg-palette-navy py-5 overflow-hidden select-none border-y border-palette-indigo shadow-md">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* First repetition */}
        <div className="flex items-center gap-8 text-white text-sm sm:text-base font-bold font-sans tracking-wide uppercase">
          {marqueeItems.map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="hover:text-palette-teal transition-colors cursor-default">
                {item}
              </span>
              <span className="text-palette-teal text-lg">✦</span>
            </React.Fragment>
          ))}
        </div>

        {/* Second repetition for seamless infinite loop */}
        <div className="flex items-center gap-8 text-white text-sm sm:text-base font-bold font-sans tracking-wide uppercase ml-8" aria-hidden="true">
          {marqueeItems.map((item, idx) => (
            <React.Fragment key={`repeat-${idx}`}>
              <span className="hover:text-palette-teal transition-colors cursor-default">
                {item}
              </span>
              <span className="text-palette-teal text-lg">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
