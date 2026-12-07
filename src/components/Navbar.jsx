import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Terminal, Sparkles, Menu, X } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function Navbar({ onNavigateHome, onNavigateProjects }) {
  const { terminalMode, toggleTerminalMode } = useTerminalMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    if (id === 'projects' && onNavigateProjects) {
      onNavigateProjects();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (onNavigateHome) {
      onNavigateHome();
    }
  };

  const accentBorder = terminalMode
    ? 'border-emerald-400/30 hover:border-emerald-400/60'
    : 'border-white/15 hover:border-cyan-400/50';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B1A]/85 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <button
          onClick={() => (onNavigateHome ? onNavigateHome() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          className="group flex items-center gap-2.5 text-left"
          aria-label="Go to top"
        >
          <span
            className={`w-9 h-9 rounded-lg flex items-center justify-center p-1 border transition-colors ${
              terminalMode
                ? 'bg-emerald-500/10 border-emerald-400/40'
                : 'bg-white/5 border-white/15 group-hover:border-cyan-400/60'
            }`}
          >
            <img
              src="/assets/Thanuka_Vishal_logo_transparent.png"
              alt="Thanuka Vishal Logo"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="hidden sm:inline font-mono text-xs text-slate-400 group-hover:text-white transition-colors">
            {terminalMode ? '~/thanuka' : 'Thanuka Vishal'}
          </span>
        </button>

        {/* Center: Minimal Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">
            {terminalMode ? '01/services' : 'Services'}
          </button>
          <button onClick={() => scrollTo('projects')} className="hover:text-white transition-colors">
            {terminalMode ? '02/work' : 'Work'}
          </button>
          <button onClick={() => scrollTo('experience')} className="hover:text-white transition-colors">
            {terminalMode ? '03/experience' : 'Experience'}
          </button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">
            {terminalMode ? '04/about' : 'About'}
          </button>
          <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors">
            {terminalMode ? '05/contact' : 'Contact'}
          </button>
        </nav>

        {/* Right: Terminal Mode Toggle + Get in touch */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTerminalMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border transition-all ${
              terminalMode
                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                : 'bg-white/5 border-white/15 text-slate-300 hover:text-white hover:border-white/30'
            }`}
            title="Toggle Terminal Mode"
          >
            {terminalMode ? <Terminal className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{terminalMode ? '>_ terminal' : 'ui mode'}</span>
          </button>

          <button
            onClick={() => scrollTo('contact')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border bg-white text-[#080B1A] hover:bg-slate-100 transition-all ${accentBorder}`}
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#080B1A]/95 backdrop-blur-lg border-b border-white/10 px-6 py-5 space-y-4">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-200">
            <button onClick={() => scrollTo('services')} className="text-left py-1 hover:text-white">
              {terminalMode ? '01 / Services' : 'Services'}
            </button>
            <button onClick={() => scrollTo('projects')} className="text-left py-1 hover:text-white">
              {terminalMode ? '02 / Work' : 'Work'}
            </button>
            <button onClick={() => scrollTo('experience')} className="text-left py-1 hover:text-white">
              {terminalMode ? '03 / Experience' : 'Experience'}
            </button>
            <button onClick={() => scrollTo('about')} className="text-left py-1 hover:text-white">
              {terminalMode ? '04 / About' : 'About'}
            </button>
            <button onClick={() => scrollTo('contact')} className="text-left py-1 hover:text-white">
              {terminalMode ? '05 / Contact' : 'Contact'}
            </button>
          </div>
          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              onClick={toggleTerminalMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border ${
                terminalMode
                  ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                  : 'bg-white/5 border-white/15 text-slate-300'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{terminalMode ? '>_ terminal' : 'ui mode'}</span>
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white text-[#080B1A]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
