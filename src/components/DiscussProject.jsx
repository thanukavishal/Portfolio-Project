import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Send, Star, Award, CheckCircle2, ArrowUpRight, Check, MessageSquare } from 'lucide-react';

export default function DiscussProject() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    const subject = encodeURIComponent(`Project Inquiry from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Thanuka,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-palette-canvas relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Title matching reference */}
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-palette-teal font-bold">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-palette-navy tracking-tight">
            Have an Awesome Project <br />
            Idea? <span className="text-palette-teal">Let’s Discuss</span>
          </h2>
          <p className="text-xs sm:text-sm text-palette-text-body max-w-lg mx-auto leading-relaxed">
            Currently open to software engineering internships and collaborative full-stack & AI opportunities. Send a message and let's talk.
          </p>
        </div>

        {/* Enhanced Form with Name, Email, and Message matching reference aesthetic */}
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-palette-border shadow-lg text-left">
          
          {sent && (
            <div className="mb-6 p-4 rounded-2xl bg-teal-50 border border-palette-teal/30 text-teal-800 text-xs sm:text-sm flex items-center gap-2.5 animate-fade-in">
              <Check className="w-4 h-4 text-palette-teal shrink-0" />
              <span>Opening your email client with your message prepared. Thank you!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-palette-navy font-bold">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-3 rounded-2xl bg-palette-canvas border border-palette-border text-xs sm:text-sm text-palette-navy placeholder-slate-400 focus:outline-none focus:border-palette-teal focus:ring-1 focus:ring-palette-teal transition-all"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-palette-navy font-bold">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-5 py-3 rounded-2xl bg-palette-canvas border border-palette-border text-xs sm:text-sm text-palette-navy placeholder-slate-400 focus:outline-none focus:border-palette-teal focus:ring-1 focus:ring-palette-teal transition-all"
                />
              </div>
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-palette-navy font-bold">
                Your Message / Project Idea
              </label>
              <textarea
                required
                rows="4"
                placeholder="Hi Thanuka, I'd like to discuss an opportunity / project idea with you..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-5 py-3 rounded-2xl bg-palette-canvas border border-palette-border text-xs sm:text-sm text-palette-navy placeholder-slate-400 focus:outline-none focus:border-palette-teal focus:ring-1 focus:ring-palette-teal transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Pill Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-palette-navy hover:bg-palette-indigo shadow-md hover:shadow-lg transition-all cursor-pointer group"
              >
                <span>Send Message</span>
                <ArrowUpRight className="w-4 h-4 text-palette-teal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </form>
        </div>

        {/* 3 Trust Badges matching reference bottom */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-2 text-xs font-semibold text-palette-navy">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>4.9/5 Academic Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-palette-teal" />
            <span>Student Leadership Awards</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Internship Ready</span>
          </div>
        </div>

      </div>
    </section>
  );
}
