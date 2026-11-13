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
    <div className="relative rounded-3xl p-8 bg-gradient-to-br from-[#E6F7F5] via-[#EFF6FC] to-[#F5F7FC] border border-[#D5EBE7] shadow-sm overflow-hidden flex flex-col justify-between">
      
      {/* Decorative top right doodle lines */}
      <div className="absolute top-4 right-4 pointer-events-none opacity-40">
        <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 25C18 10 35 8 55 5" stroke="#16C7B5" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 32C24 18 42 16 58 13" stroke="#16C7B5" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#11145C] tracking-tight">
          Why Hire Me?
        </h3>
        
        <p className="text-xs sm:text-sm text-[#27324A]/80 leading-relaxed max-w-sm">
          I bring a mix of technical skills, creativity and a passion for solving real-world problems.
        </p>
      </div>

      {/* 2x2 Metric Badges Grid */}
      <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-[#16C7B5]/15">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center shrink-0 shadow-xs`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-sm font-extrabold text-[#11145C] leading-none">
                  {item.title}
                </div>
                <div className="text-[11px] text-[#27324A]/70 font-medium mt-0.5">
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
