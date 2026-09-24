import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Sparkles, ArrowUpRight, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer({ onNavigatePage }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-palette-navy text-white pt-16 pb-12 border-t border-palette-indigo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Banner matching reference: Lets Connect there + Hire me ↗ */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-12 border-b border-white/10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Lets Connect <span className="text-palette-teal">there</span>
          </h2>

          <a
            href={`mailto:${personalInfo.email}?subject=Collaboration%20Opportunity`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-palette-navy bg-white hover:bg-palette-teal hover:text-white transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Hire me</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Multi-column layout matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand & Brief Story */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={personalInfo.portraitImage}
                alt="Thanuka Vishal"
                className="w-10 h-10 rounded-full object-cover object-top border-2 border-palette-teal shadow-md"
              />
              <span className="font-extrabold text-xl tracking-tight uppercase">
                Thanuka <span className="text-palette-teal">Vishal</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Computer Science undergraduate at the University of Peradeniya. Passionate about building robust full-stack software systems and exploring computer vision pipelines.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-palette-teal flex items-center justify-center transition-colors text-white"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-palette-teal flex items-center justify-center transition-colors text-white"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-palette-teal flex items-center justify-center transition-colors text-white"
                aria-label="Email Thanuka"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Navigation
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li>
                <a href="#home" onClick={() => onNavigatePage && onNavigatePage('home')} className="hover:text-palette-teal transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" onClick={() => onNavigatePage && onNavigatePage('home')} className="hover:text-palette-teal transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#experience" onClick={() => onNavigatePage && onNavigatePage('home')} className="hover:text-palette-teal transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" onClick={() => onNavigatePage && onNavigatePage('home')} className="hover:text-palette-teal transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <button 
                  onClick={() => onNavigatePage && onNavigatePage('all-projects')} 
                  className="hover:text-palette-teal transition-colors text-left"
                >
                  All Projects Archive
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
              Direct Contact
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-palette-teal transition-colors font-medium">
                  {personalInfo.email}
                </a>
              </div>
              <div>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-palette-teal transition-colors">
                  linkedin.com/in/thanuka-vishal
                </a>
              </div>
              <div className="text-slate-400">
                {personalInfo.location}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Copyright © 2026 Thanuka Vishal. All Rights Reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-palette-teal" />
          </button>
        </div>

      </div>
    </footer>
  );
}
