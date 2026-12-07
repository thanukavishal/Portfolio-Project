import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin, Instagram, Facebook } from 'lucide-react';

export default function Footer({ onNavigatePage }) {
  const navLinks = [
    { label: 'Work', href: '#projects', id: 'projects' },
    { label: 'Capabilities', href: '#capabilities', id: 'capabilities' },
    { label: 'Approach', href: '#approach', id: 'approach' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (onNavigatePage) {
      onNavigatePage('home');
    }
    setTimeout(() => {
      const el = document.getElementById(link.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <footer className="bg-[#060810] text-[#F1F5F9] pt-14 pb-10 border-t border-[#1B2636] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10 space-y-10">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[#1B2636]">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#101625] border border-[#1B2636] flex items-center justify-center p-1.5">
              <img
                src="/assets/Thanuka_Vishal_logo_transparent.png"
                alt="Thanuka Vishal Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-display font-bold text-base tracking-tight leading-none text-[#F1F5F9]">
                Thanuka <span className="text-[#24D6C4]">Vishal</span>
              </div>
              <div className="font-mono text-[11px] text-[#9BA8B8] mt-1">
                Design · Code · Computer Vision
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-[#9BA8B8]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="hover:text-[#24D6C4] transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#101625] border border-[#1B2636] hover:border-[#24D6C4] hover:text-[#24D6C4] flex items-center justify-center transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#101625] border border-[#1B2636] hover:border-[#24D6C4] hover:text-[#24D6C4] flex items-center justify-center transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="https://instagram.com/thanuka.vishal"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#101625] border border-[#1B2636] hover:border-[#24D6C4] hover:text-[#24D6C4] flex items-center justify-center transition-colors"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href="https://facebook.com/thanuka.vishal"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-[#101625] border border-[#1B2636] hover:border-[#24D6C4] hover:text-[#24D6C4] flex items-center justify-center transition-colors"
              aria-label="Facebook Profile"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-[#64748B]">
          <span>© 2026 Thanuka Vishal. All rights reserved.</span>
          <span>University of Peradeniya · Kandy, Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}
