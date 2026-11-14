import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowRight, Mail, Linkedin, Github, Check, ChevronDown } from 'lucide-react';

export default function DiscussProject() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack Web Development',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    const subject = encodeURIComponent(`Project Inquiry: ${formData.projectType} from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Thanuka,\n\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', projectType: 'Full-Stack Web Development', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#0B0F24] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Deep Midnight Card Container */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-[#0F142D] border border-[#1F2752] p-8 sm:p-12 lg:p-16 shadow-xl overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Form & Heading (lg:col-span-7) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2 relative">
                <span className="text-xs font-bold text-[#16C7B5] uppercase tracking-wider">
                  Get In Touch
                </span>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                  Have an idea? <br />
                  Let's build something <br />
                  <span className="text-[#16C7B5]">amazing together.</span>
                </h2>

                {/* Playful curved doodle arrow pointing down */}
                <div className="hidden sm:block absolute -bottom-4 right-10 pointer-events-none opacity-40">
                  <svg width="70" height="40" viewBox="0 0 70 40" fill="none">
                    <path d="M5 10C25 5 45 15 50 30" stroke="#16C7B5" strokeWidth="2" strokeLinecap="round" />
                    <path d="M42 28L51 32L53 22" stroke="#16C7B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {sent && (
                <div className="p-4 rounded-xl bg-teal-950/80 border border-[#16C7B5]/40 text-teal-300 text-xs sm:text-sm flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16C7B5] shrink-0" />
                  <span>Preparing your email client with your message. Thank you!</span>
                </div>
              )}

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                
                {/* Name & Email 2-Column Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#080B1A] border border-[#1F2752] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#16C7B5] focus:ring-1 focus:ring-[#16C7B5] shadow-xs transition-all"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#080B1A] border border-[#1F2752] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#16C7B5] focus:ring-1 focus:ring-[#16C7B5] shadow-xs transition-all"
                  />
                </div>

                {/* Project Type Select */}
                <div className="relative">
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#080B1A] border border-[#1F2752] text-xs sm:text-sm text-white focus:outline-none focus:border-[#16C7B5] focus:ring-1 focus:ring-[#16C7B5] shadow-xs transition-all appearance-none cursor-pointer"
                  >
                    <option value="Full-Stack Web Development" className="bg-[#080B1A] text-white">Full-Stack Web Development</option>
                    <option value="AI & Computer Vision" className="bg-[#080B1A] text-white">AI & Computer Vision</option>
                    <option value="UI/UX & Design Solutions" className="bg-[#080B1A] text-white">UI/UX & Design Solutions</option>
                    <option value="Software Engineering Internship" className="bg-[#080B1A] text-white">Software Engineering Internship</option>
                    <option value="Other Project Inquiry" className="bg-[#080B1A] text-white">Other Project Inquiry</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {/* Message Textarea */}
                <textarea
                  required
                  rows="4"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B1A] border border-[#1F2752] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#16C7B5] focus:ring-1 focus:ring-[#16C7B5] shadow-xs transition-all resize-none"
                />

                {/* Send Message Full Width Teal Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-extrabold text-sm text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] shadow-md shadow-[#16C7B5]/25 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4 text-[#080B1A]" />
                </button>

              </form>

            </div>

            {/* Right Column: Direct Info & 3D Tech Illustration (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 pl-0 lg:pl-6">
              
              <div className="space-y-4">
                <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Or reach me directly
                </div>

                <div className="space-y-3">
                  {/* Email */}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 hover:text-[#16C7B5] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#16C7B5]/12 text-[#16C7B5] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="font-semibold">{personalInfo.email}</span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 hover:text-[#16C7B5] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#16C7B5]/12 text-[#16C7B5] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <span className="font-semibold">linkedin.com/in/thanuka-vishal</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 hover:text-[#16C7B5] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#16C7B5]/12 text-[#16C7B5] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Github className="w-4 h-4" />
                    </div>
                    <span className="font-semibold">github.com/thanukavishal</span>
                  </a>
                </div>
              </div>

              {/* Sleek Laptop Graphic Vector Illustration */}
              <div className="relative pt-4 flex justify-center lg:justify-end">
                <div className="w-full max-w-[280px] drop-shadow-xl hover:scale-105 transition-transform duration-500">
                  <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                    {/* Screen frame */}
                    <rect x="40" y="20" width="240" height="150" rx="10" fill="#13193A" stroke="#1F2752" strokeWidth="2" />
                    <rect x="48" y="28" width="224" height="134" rx="6" fill="#080B1A" />
                    
                    {/* Screen Content: Tech dashboard with Teal accents */}
                    <rect x="60" y="40" width="60" height="8" rx="4" fill="#16C7B5" />
                    <rect x="60" y="55" width="90" height="6" rx="3" fill="#1F2752" />
                    <rect x="60" y="66" width="75" height="6" rx="3" fill="#1F2752" />
                    
                    <rect x="60" y="85" width="95" height="60" rx="6" fill="#0F142D" stroke="#1F2752" strokeWidth="1" />
                    <rect x="165" y="85" width="95" height="60" rx="6" fill="#0F142D" stroke="#1F2752" strokeWidth="1" />
                    
                    {/* Mini chart in screen */}
                    <path d="M70 130L90 115L110 122L135 100" stroke="#16C7B5" strokeWidth="2.5" strokeLinecap="round" />
                    
                    {/* Laptop Base */}
                    <path d="M10 170L310 170L290 195L30 195Z" fill="#1F2752" />
                    <path d="M130 170H190V174H130Z" fill="#334155" />
                    <rect x="25" y="193" width="270" height="4" rx="2" fill="#334155" />
                  </svg>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
