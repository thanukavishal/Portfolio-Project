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
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  const navItems = [
    { id: 'projects', label: 'Work', cmd: '01/work' },
    { id: 'capabilities', label: 'Capabilities', cmd: '02/capabilities' },
    { id: 'approach', label: 'Approach', cmd: '03/approach' },
    { id: 'experience', label: 'Experience', cmd: '04/experience' },
    { id: 'about', label: 'About', cmd: '05/about' },
  ];

  const accentColor = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B14]/90 backdrop-blur-xl border-b border-[#1B2636] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <button
          onClick={() => (onNavigateHome ? onNavigateHome() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          className="group flex items-center gap-3 text-left cursor-pointer"
          aria-label="Go to top"
        >
          <span
            className={`w-9 h-9 rounded-lg flex items-center justify-center p-1.5 border transition-colors ${
              terminalMode
                ? 'bg-emerald-500/10 border-emerald-400/40'
                : 'bg-[#101625] border-[#1B2636] group-hover:border-[#24D6C4]/60'
            }`}
          >
            <img
              src="/assets/Thanuka_Vishal_logo_transparent.png"
              alt="Thanuka Vishal Logo"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F1F5F9] group-hover:text-white transition-colors">
              {terminalMode ? '~/thanuka-vishal' : 'Thanuka Vishal'}
            </span>
            <span className={`font-mono text-[10px] mt-0.5 ${accentColor}`}>
              CS · Full-Stack &amp; AI
            </span>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9BA8B8]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="hover:text-[#F1F5F9] transition-colors cursor-pointer font-sans"
            >
              {terminalMode ? (
                <span className="font-mono text-xs">{item.cmd}</span>
              ) : (
                item.label
              )}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTerminalMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer ${
              terminalMode
                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                : 'bg-[#101625] border-[#1B2636] text-[#9BA8B8] hover:text-[#F1F5F9] hover:border-[#24D6C4]/40'
            }`}
            title="Toggle Terminal Mode"
          >
            {terminalMode ? <Terminal className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-[#24D6C4]" />}
            <span>{terminalMode ? '>_ terminal' : 'editorial'}</span>
          </button>

          <button
            onClick={() => scrollTo('contact')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              terminalMode
                ? 'bg-emerald-400 text-[#080B14] hover:bg-emerald-300'
                : 'bg-[#24D6C4] text-[#080B14] hover:bg-[#4AE8D8]'
            }`}
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg border border-[#1B2636] bg-[#101625] text-[#9BA8B8] hover:text-[#F1F5F9]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#080B14]/95 backdrop-blur-xl border-b border-[#1B2636] px-5 py-6 space-y-5">
          <div className="flex flex-col gap-3 text-base font-medium text-[#F1F5F9]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left py-1.5 border-b border-[#1B2636]/60 hover:text-[#24D6C4] transition-colors flex items-center justify-between"
              >
                <span>{terminalMode ? item.cmd : item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#9BA8B8]" />
              </button>
            ))}
          </div>
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              onClick={toggleTerminalMode}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono border ${
                terminalMode
                  ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                  : 'bg-[#101625] border-[#1B2636] text-[#9BA8B8]'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{terminalMode ? '>_ terminal' : 'editorial'}</span>
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold bg-[#24D6C4] text-[#080B14]"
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
