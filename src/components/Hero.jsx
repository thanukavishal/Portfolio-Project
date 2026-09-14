import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight, 
  FileDown, 
  Check, 
  Copy, 
  Terminal, 
  Cpu, 
  Sparkles,
  ExternalLink 
} from 'lucide-react';

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background ambient glow spots */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Narrative & Actions */}
          <div className="lg:col-span-7 space-y-7">
            {/* Status indicator pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-800/50 text-cyan-300 text-xs sm:text-sm font-mono tracking-wide shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Open for Software Engineering Internships</span>
            </div>

            {/* Name and titles */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight font-sans">
                Thanuka <span className="text-gradient">Vishal</span>
              </h1>
              
              <div className="text-xl sm:text-2xl font-semibold text-slate-300 flex flex-wrap items-center gap-2">
                <span>Computer Science Undergraduate</span>
                <span className="text-cyan-400 font-mono text-sm px-2.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40">
                  UoP '27
                </span>
              </div>

              {/* Roles tag */}
              <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-medium text-cyan-300/90 font-mono">
                <span>Full-Stack Developer</span>
                <span className="text-slate-600">•</span>
                <span>AI/ML Enthusiast</span>
                <span className="text-slate-600">•</span>
                <span>Designer</span>
              </div>
            </div>

            {/* Concise Bio */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-sans">
              I build practical software solutions that combine technology and creative problem-solving. Bridging robust full-stack engineering with computer vision and user-first digital design.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/25 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <FileDown className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social & Contact Strip */}
            <div className="flex items-center gap-5 pt-3 text-slate-400">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors group"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5 group-hover:text-cyan-400 transition-colors" />
                <span className="font-mono text-xs hidden sm:inline">GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors group"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5 group-hover:text-cyan-400 transition-colors" />
                <span className="font-mono text-xs hidden sm:inline">LinkedIn</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors group focus:outline-none"
                title="Click to copy email address"
              >
                <Mail className="w-5 h-5 group-hover:text-cyan-400 transition-colors" />
                <span className="font-mono text-xs hidden sm:inline">{personalInfo.email}</span>
                {copiedEmail ? (
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-800">
                    <Check className="w-3 h-3" /> Copied!
                  </span>
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            </div>
          </div>

          {/* Right Column: High-Tech Interactive Visual Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Decorative border backdrop glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-xl opacity-75" />
              
              <div className="relative rounded-2xl glass-panel p-6 shadow-2xl border border-slate-800 space-y-5">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span>thanuka.profile</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded">
                    ACTIVE
                  </span>
                </div>

                {/* Profile Avatar / Art Card */}
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 border border-slate-800/90 p-5">
                  <div className="flex items-start gap-4">
                    {/* Stylized monogram / avatar frame */}
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 p-0.5 shadow-lg shadow-cyan-500/20 shrink-0">
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-mono font-bold text-2xl text-cyan-300">
                        TV
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-base font-bold text-white flex items-center gap-1.5">
                        <span>Thanuka Vishal</span>
                        <Sparkles className="w-4 h-4 text-amber-400" />
                      </div>
                      <div className="text-xs text-slate-400">
                        University of Peradeniya
                      </div>
                      <div className="text-xs font-mono text-cyan-400/90">
                        Faculty of Science • CS Dept.
                      </div>
                    </div>
                  </div>

                  {/* Code snippet inside card */}
                  <div className="mt-4 pt-3 border-t border-slate-800/70 font-mono text-xs text-slate-300 space-y-1 bg-slate-950/60 p-3 rounded-lg border border-slate-800/50">
                    <div><span className="text-purple-400">const</span> <span className="text-yellow-300">developer</span> = &#123;</div>
                    <div className="pl-4"><span className="text-slate-400">focus:</span> <span className="text-emerald-300">['Full-Stack', 'CV / AI']</span>,</div>
                    <div className="pl-4"><span className="text-slate-400">stack:</span> <span className="text-emerald-300">['MERN', 'Python', 'OpenCV']</span>,</div>
                    <div className="pl-4"><span className="text-slate-400">mindset:</span> <span className="text-cyan-300">'Clean code + Elegant UI'</span>,</div>
                    <div className="pl-4"><span className="text-slate-400">openToInternships:</span> <span className="text-cyan-400">true</span></div>
                    <div>&#125;;</div>
                  </div>
                </div>

                {/* Floating Tech Badges Strip */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-500/40 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>React / MERN</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-500/40 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span>Python / OpenCV</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-500/40 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Node.js / Express</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-500/40 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>Figma / UI Systems</span>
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
