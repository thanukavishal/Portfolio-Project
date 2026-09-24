import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Track scroll for sticky background and active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (activePage !== 'home') return;

      // If near top
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      // If reached bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection('contact');
        return;
      }

      // Track sections in order
      const sections = ['home', 'services', 'experience', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 220; // offset for navbar height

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
    handleScroll(); // Initial evaluation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const navLinks = [
    { 
      id: 'home', 
      label: 'Home', 
      href: '#home', 
      onClick: () => { 
        setActivePage('home'); 
        setActiveSection('home');
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
      } 
    },
    { 
      id: 'services', 
      label: 'Services', 
      href: '#services', 
      onClick: () => { 
        setActivePage('home'); 
        setActiveSection('services');
      } 
    },
    { 
      id: 'experience', 
      label: 'Experience', 
      href: '#experience', 
      onClick: () => { 
        setActivePage('home'); 
        setActiveSection('experience');
      } 
    },
    { 
      id: 'about', 
      label: 'About', 
      href: '#about', 
      onClick: () => { 
        setActivePage('home'); 
        setActiveSection('about');
      } 
    },
    { 
      id: 'projects', 
      label: 'Projects', 
      href: '#projects', 
      onClick: () => { 
        setActivePage('home'); 
        setActiveSection('projects');
      } 
    },
    { 
      id: 'all-projects', 
      label: 'All Projects', 
      href: '#all-projects', 
      onClick: () => { 
        setActivePage('all-projects'); 
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
      } 
    },
    { 
      id: 'contact', 
      label: 'Contact', 
      href: '#contact', 
      onClick: () => { 
        setActivePage('home'); 
        setActiveSection('contact');
      } 
    },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#ffffff]/92 backdrop-blur-md border-b border-palette-border shadow-sm py-3.5' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with Thanuka's avatar */}
          <button 
            onClick={() => { setActivePage('home'); setActiveSection('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2.5 text-palette-navy hover:opacity-85 transition-opacity text-left cursor-pointer group"
          >
            <div className="relative">
              <img
                src={personalInfo.portraitImage}
                alt="Thanuka Vishal"
                className="w-8 h-8 rounded-full object-cover object-top border-2 border-palette-teal shadow-xs group-hover:scale-105 transition-transform"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" title="Available for opportunities" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-palette-navy font-sans uppercase">
              Thanuka <span className="text-palette-teal">Vishal</span>
            </span>
          </button>

          {/* Desktop Navigation Links with Active Section Scroll Spy */}
          <nav className="hidden md:flex items-center gap-1 bg-white border border-palette-border rounded-full px-5 py-2 shadow-sm">
            {navLinks.map((link) => {
              const isCurrent = activePage === 'all-projects'
                ? link.id === 'all-projects'
                : activeSection === link.id;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.onClick) {
                      link.onClick();
                    }
                  }}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                    isCurrent 
                      ? 'bg-palette-navy text-white shadow-sm scale-105' 
                      : 'text-palette-text-body hover:text-palette-navy hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Button (Hire Me ↗) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => {
                setActivePage('home');
                setActiveSection('contact');
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-palette-navy hover:bg-palette-indigo transition-all duration-200 shadow-md shadow-palette-navy/10 hover:shadow-lg hover:-translate-y-0.5"
            >
              <span>Hire me</span>
              <ArrowUpRight className="w-4 h-4 text-palette-teal" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-palette-navy hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-palette-border px-6 pt-4 pb-6 space-y-3 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isCurrent = activePage === 'all-projects'
                ? link.id === 'all-projects'
                : activeSection === link.id;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    if (link.onClick) link.onClick();
                    setMobileMenuOpen(false);
                  }}
                  className={`text-sm font-semibold px-3 py-2 rounded-lg transition-colors ${
                    isCurrent
                      ? 'bg-palette-navy text-white font-bold'
                      : 'text-palette-navy hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => {
                  setActivePage('home');
                  setActiveSection('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-palette-navy hover:bg-palette-indigo shadow-md"
              >
                <span>Hire me</span>
                <ArrowUpRight className="w-4 h-4 text-palette-teal" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
