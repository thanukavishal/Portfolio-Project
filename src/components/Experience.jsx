import React, { useState } from 'react';
import { Download, Users, Briefcase, GraduationCapIcon } from 'lucide-react';
import WhyHireMe from './WhyHireMe';

export default function Experience({ experiences: propExperiences }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleResumeDownload = () => {
    window.open('./assets/Thanuka_Vishal_CV.pdf', '_blank', 'noopener,noreferrer');
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 1500);
  };

  const defaultTimelineItems = [
    {
      id: 1,
      title: 'Jenesais (Pvt) Ltd - Designer',
      subtitle: '2025 - Present',
      description: 'Freelance UI/UX work with a focus on research and design thinking.',
      icon: Briefcase,
      iconBg: 'bg-[#16C7B5]/20 text-[#16C7B5]',
    },
    {
      id: 2,
      title: 'University of Peradeniya',
      subtitle: 'BSc (Hons) Computer Science (2023 - Present)',
      description: 'Studying a range of subjects including AI, Advanced Algorithms, and Software Engineering.',
      icon: GraduationCapIcon,
      iconBg: 'bg-[#F59E0B]/20 text-[#F59E0B]',
    },
    {
      id: 3,
      title: 'Head of Social Media',
      subtitle: 'Vibhava Social (2024 - 2025)',
      description: 'Spearheaded Vibhava Social Media strategy, growing the platform through innovative campaigns.',
      icon: Users,
      iconBg: 'bg-[#38BDF8]/20 text-[#38BDF8]',
    }
  ];

  const iconOptions = [
    { icon: Briefcase, iconBg: 'bg-[#16C7B5]/20 text-[#16C7B5]' },
    { icon: GraduationCapIcon, iconBg: 'bg-[#F59E0B]/20 text-[#F59E0B]' },
    { icon: Users, iconBg: 'bg-[#38BDF8]/20 text-[#38BDF8]' },
  ];

  const timelineItems =
    propExperiences && propExperiences.length > 0
      ? propExperiences.map((item, idx) => ({
          id: item._id || item.id || idx,
          title: item.role ? `${item.organization} - ${item.role}` : item.organization,
          subtitle: item.period,
          description: item.description,
          icon: iconOptions[idx % iconOptions.length].icon,
          iconBg: iconOptions[idx % iconOptions.length].iconBg,
        }))
      : defaultTimelineItems;

  return (
    <section id="experience" className="py-20 lg:py-24 bg-[#080B1A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left Column: Journey So Far Timeline (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-between">

            {/* Header */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2">
                <span className="text-xs font-bold text-[#16C7B5] uppercase tracking-wider">
                  My Experience
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Journey So Far
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
                A blend of professional experience, academic achievements and leadership roles.
              </p>

              {/* View Full Resume Button */}
              <div className="pt-2">
                <a
                  href="./assets/Thanuka_Vishal_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#0F142D] hover:bg-[#13193A] border border-[#1F2752] hover:border-[#16C7B5]/50 shadow-md transition-all cursor-pointer"
                >
                  <span>View Full Resume</span>
                  <Download className="w-3.5 h-3.5 text-[#16C7B5]" />
                </a>
              </div>
            </div>

            {/* Vertical Timeline */}
            <div className="relative pl-6 sm:pl-8 space-y-8 my-auto">

              {timelineItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="relative flex items-start gap-4 sm:gap-6 group">

                    {/* Timeline Node Icon */}
                    <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full ${item.iconBg} flex items-center justify-center shrink-0 z-10 shadow-md group-hover:scale-110 transition-transform -ml-3.5 sm:-ml-4.5 border-2 border-[#080B1A]`}>
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>

                    {/* Content */}
                    <div className="space-y-1 text-left">
                      <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-[#16C7B5] transition-colors">
                        {item.title}
                      </h3>
                      <div className="text-[11px] sm:text-xs font-semibold text-[#16C7B5]">
                        {item.subtitle}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed pt-0.5">
                        {item.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

          </div>

          {/* Right Column: Why Hire Me Card (lg:col-span-5) */}
          <div className="lg:col-span-5 flex">
            <WhyHireMe />
          </div>

        </div>

      </div>
    </section>
  );
}
