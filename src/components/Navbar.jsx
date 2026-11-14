import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (activePage !== 'home') return;

      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection('contact');
        return;
      }

      const sections = ['home', 'about', 'services', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const id = sections[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const navLinks = [
    { 
      id: 'home', 
      label: 'Home', 
      href: '#home',
      action: () => {
        setActivePage('home');
        setActiveSection('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    { 
      id: 'about', 
      label: 'About', 
      href: '#about',
      action: () => {
        setActivePage('home');
        setActiveSection('about');
        const el = document.getElementById('about');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    { 
      id: 'services', 
      label: 'Services', 
      href: '#services',
      action: () => {
        setActivePage('home');
        setActiveSection('services');
        const el = document.getElementById('services');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    { 
      id: 'experience', 
      label: 'Experience', 
      href: '#experience',
      action: () => {
        setActivePage('home');
        setActiveSection('experience');
        const el = document.getElementById('experience');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    { 
      id: 'projects', 
      label: 'Portfolio', 
      href: '#projects',
      action: () => {
        setActivePage('home');
        setActiveSection('projects');
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    { 
      id: 'contact', 
      label: 'Contact', 
      href: '#contact',
      action: () => {
        setActivePage('home');
        setActiveSection('contact');
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#080B1A]/85 backdrop-blur-md border-b border-[#1F2752] py-3.5 shadow-lg shadow-black/20' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with TV mark */}
          <button 
            onClick={() => {
              setActivePage('home');
              setActiveSection('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer group focus:outline-none"
          >
            {/* TV Monogram SVG */}
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-transparent group-hover:scale-105 transition-transform">
              <svg width="34" height="28" viewBox="0 0 34 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* T bar in White */}
                <path d="M2 5H18" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M10 5V24" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                {/* V shape with Teal accent */}
                <path d="M16 5L24 24L32 5" stroke="#16C7B5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg tracking-wider text-white font-sans uppercase leading-none">
                Thanuka <span className="text-[#16C7B5]">Vishal</span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links Pill Container */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0F142D]/90 backdrop-blur-md border border-[#1F2752] rounded-full px-3 py-1.5 shadow-md">
            {navLinks.map((link) => {
              const isCurrent = activePage === 'home' && activeSection === link.id;

              return (
                <button
                  key={link.id}
                  onClick={link.action}
                  className={`text-xs font-bold px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isCurrent 
                      ? 'bg-[#16C7B5] text-[#080B1A] shadow-sm' 
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Let's Talk Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('home');
                setActiveSection('contact');
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] transition-all duration-200 shadow-md shadow-[#16C7B5]/25 hover:shadow-lg hover:-translate-y-0.5"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F142D]/95 backdrop-blur-md border-b border-[#1F2752] px-6 pt-4 pb-6 space-y-2 shadow-2xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isCurrent = activePage === 'home' && activeSection === link.id;

              return (
                <button
                  key={link.id}
                  onClick={() => {
                    link.action();
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#16C7B5] text-[#080B1A]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => {
                  setActivePage('home');
                  setActiveSection('contact');
                  setMobileMenuOpen(false);
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] shadow-md shadow-[#16C7B5]/20"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
