import React from 'react';
import { CheckCircle2, Users2, Trophy, Zap } from 'lucide-react';

export default function WhyHireMe() {
  const highlights = [
    {
      icon: CheckCircle2,
      color: 'bg-[#16C7B5] text-white',
      title: '10+',
      subtitle: 'Projects'
    },
    {
      icon: Users2,
      color: 'bg-[#2B7FFF] text-white',
      title: '5+',
      subtitle: 'Technologies'
    },
    {
      icon: Trophy,
      color: 'bg-[#F59E0B] text-white',
      title: 'Leadership',
      subtitle: 'Experience'
    },
    {
      icon: Zap,
      color: 'bg-[#10B981] text-white',
      title: 'Fast',
      subtitle: 'Learner'
    }
  ];

  return (
    <div className="relative rounded-2xl p-6 sm:p-7 bg-white/[0.02] border border-white/10 overflow-hidden flex flex-col justify-between">
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
          highlights
        </p>
        <h3 className="font-display text-2xl font-semibold text-white">
          Why Hire Me?
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          I bring a mix of technical depth, UI craft, and a bias for shipping real-world software.
        </p>
      </div>

      {/* Visual Illustration */}
      <div className="my-5 rounded-xl overflow-hidden border border-white/10 bg-[#080B1A]">
        <img
          src="/assets/why-hire-me.jpg"
          alt="Software Engineering and AI Visual"
          className="w-full h-44 object-cover opacity-90 hover:opacity-100 hover:scale-[1.02] transition-all duration-500"
        />
      </div>

      {/* 2x2 Metric Badges Grid */}
      <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-[#1F2752]">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center shrink-0 shadow-sm`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-sm font-extrabold text-white leading-none">
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {item.subtitle}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
