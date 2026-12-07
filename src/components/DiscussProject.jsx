import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowRight, ArrowUpRight, Mail, Linkedin, Github, Check, ChevronDown } from 'lucide-react';
import { useTerminalMode } from '../context/TerminalModeContext';

export default function DiscussProject() {
  const { terminalMode } = useTerminalMode();
  const accentText = terminalMode ? 'text-emerald-400' : 'text-[#24D6C4]';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Software Engineering Internship',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${formData.projectType} from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Thanuka,\n\nName: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.projectType}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({
        name: '',
        email: '',
        projectType: 'Software Engineering Internship',
        message: '',
      });
    }, 4500);
  };

  const directChannels = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/thanuka-vishal',
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/thanukavishal',
      href: personalInfo.github,
      icon: Github,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="py-28 lg:py-36 px-5 sm:px-6 bg-[#080B14] relative overflow-hidden"
    >
      {/* Subtle bottom radial glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#24D6C4]/[0.06] blur-3xl rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Large Editorial Heading */}
        <div className="space-y-4 pb-12 mb-12 border-b border-[#1B2636]">
          <p className={`font-mono text-xs uppercase tracking-[0.2em] ${accentText}`}>
            07 / contact
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F1F5F9] leading-[1.05]">
            Something worth <br className="hidden sm:block" />
            <span className={accentText}>building together?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#9BA8B8] max-w-2xl leading-relaxed">
            Open to software engineering internships, full-stack collaborations, and technical
            conversations. Reach out via the form or connect directly.
          </p>
        </div>

        {/* Two-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left 7 Cols: High-Readability Form */}
          <div className="lg:col-span-7">
            {sent && (
              <div className="mb-6 p-4 rounded-xl bg-[#101625] border border-[#24D6C4]/50 text-[#24D6C4] text-sm flex items-center gap-3">
                <Check className="w-4 h-4 shrink-0" />
                <span>Opening your email client with your prepared message. Thank you!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9BA8B8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Perera"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#101625] border border-[#1B2636] text-sm sm:text-base text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#24D6C4] focus:ring-1 focus:ring-[#24D6C4] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9BA8B8]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#101625] border border-[#1B2636] text-sm sm:text-base text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#24D6C4] focus:ring-1 focus:ring-[#24D6C4] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9BA8B8]"
                >
                  Topic / Opportunity
                </label>
                <div className="relative">
                  <select
                    id="contact-topic"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#101625] border border-[#1B2636] text-sm sm:text-base text-[#F1F5F9] focus:outline-none focus:border-[#24D6C4] focus:ring-1 focus:ring-[#24D6C4] transition-all appearance-none cursor-pointer"
                  >
                    <option value="Software Engineering Internship" className="bg-[#101625] text-[#F1F5F9]">
                      Software Engineering Internship
                    </option>
                    <option value="Full-Stack Web Development" className="bg-[#101625] text-[#F1F5F9]">
                      Full-Stack Web Development
                    </option>
                    <option value="AI & Computer Vision" className="bg-[#101625] text-[#F1F5F9]">
                      AI &amp; Computer Vision
                    </option>
                    <option value="UI/UX & Design Solutions" className="bg-[#101625] text-[#F1F5F9]">
                      UI/UX &amp; Design Solutions
                    </option>
                    <option value="General Inquiry" className="bg-[#101625] text-[#F1F5F9]">
                      General Inquiry
                    </option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#9BA8B8] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9BA8B8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows="5"
                  placeholder="Share a bit about the role, project, or timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#101625] border border-[#1B2636] text-sm sm:text-base text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#24D6C4] focus:ring-1 focus:ring-[#24D6C4] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-sm sm:text-base text-[#080B14] bg-[#24D6C4] hover:bg-[#4AE8D8] shadow-[0_12px_30px_-10px_rgba(36,214,196,0.45)] transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right 5 Cols: High-Visibility Direct Contact & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-xs uppercase tracking-widest text-[#9BA8B8]">
              Direct Channels
            </div>

            <div className="space-y-3">
              {directChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#101625] border border-[#1B2636] hover:border-[#24D6C4]/50 transition-all"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#080B14] border border-[#1B2636] text-[#24D6C4] flex items-center justify-center shrink-0 group-hover:border-[#24D6C4]/50 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                          {channel.label}
                        </div>
                        <div className="font-sans text-sm sm:text-base font-semibold text-[#F1F5F9] group-hover:text-[#24D6C4] transition-colors truncate">
                          {channel.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#24D6C4] shrink-0 transition-colors" />
                  </a>
                );
              })}
            </div>

            {/* Subtle Location & Response Note */}
            <div className="p-5 rounded-2xl border border-[#1B2636] bg-[#0B101D] font-mono text-xs text-[#9BA8B8] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">BASE</span>
                <span className="text-[#F1F5F9]">{personalInfo.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">RESPONSE</span>
                <span className={accentText}>Usually within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
