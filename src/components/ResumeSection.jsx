import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { FileDown, Eye, Check, Sparkles, ExternalLink } from 'lucide-react';

export default function ResumeSection() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    // Create an automated clean PDF/printable text summary or trigger CV download
    setTimeout(() => {
      setDownloading(false);
      window.print();
    }, 600);
  };

  return (
    <section id="resume" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden glass-panel border border-slate-700/80 p-8 sm:p-12 text-center bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-950/90 shadow-2xl">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Full Curriculum Vitae</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to know more?
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Download my complete resume with comprehensive project details, leadership initiatives, and academic achievements.
            </p>

            {/* Quick overview metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 pb-2 text-left">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-xs text-slate-400 font-mono">Degree</div>
                <div className="text-sm font-bold text-white">BSc (Hons) CS</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-xs text-slate-400 font-mono">Stack</div>
                <div className="text-sm font-bold text-white">MERN & Python</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-xs text-slate-400 font-mono">Leadership</div>
                <div className="text-sm font-bold text-white">VP, Leo Club</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-xs text-slate-400 font-mono">Graduation</div>
                <div className="text-sm font-bold text-white">Expected 2027</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/25 transition-all duration-200 transform hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer"
              >
                {downloading ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950" />
                    <span>Preparing CV...</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-5 h-5" />
                    <span>Download CV / Print</span>
                  </>
                )}
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-slate-500 transition-all duration-200 text-sm sm:text-base"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400" />
                <span>LinkedIn Resume</span>
              </a>
            </div>

            <p className="text-xs text-slate-400 font-mono">
              Available in PDF format • Up-to-date for 2026/2027 internship cycles
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}
