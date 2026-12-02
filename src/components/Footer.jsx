import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin, Youtube, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer({ onNavigatePage }) {
  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Portfolio', href: '#projects', id: 'projects' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (onNavigatePage) {
      onNavigatePage('home');
    }
    const el = document.getElementById(link.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050713] text-white pt-14 pb-10 border-t border-[#1F2752] relative overflow-hidden">

      {/* Subtle organic bottom curve glow */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-[#16C7B5]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">

        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">

          {/* Left: Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/assets/Thanuka_Vishal_logo_transparent.png"
                alt="Thanuka Vishal Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-extrabold text-base tracking-wider uppercase leading-none">
                Thanuka <span className="text-[#16C7B5]">Vishal</span>
              </div>
              <div className="text-[11px] text-slate-400 font-medium tracking-wide mt-1">
                Build. Innovate. Grow.
              </div>
            </div>
          </div>

          {/* Center: Nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="hover:text-[#16C7B5] transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Follow Me & Social Icons */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:inline">
              Follow Me
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#16C7B5] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#16C7B5] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="https://instagram.com/thanuka.vishal"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#16C7B5] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="YouTube Channel"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://facebook.com/thanuka.vishal"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#16C7B5] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="Twitter / X Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright Bottom Bar */}
        <div className="text-center text-xs text-slate-400 font-medium">
          © 2026 Thanuka Vishal. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
