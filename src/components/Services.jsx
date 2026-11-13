import React from 'react';
import { ArrowRight, Code2, Cpu, Palette } from 'lucide-react';

export default function Services({ onSelectService }) {
  const services = [
    {
      id: 'fullstack',
      title: 'Full-Stack Web Development',
      description: 'Modern, scalable and high-performance web applications built with clean architecture and reactive UI.',
      icon: Code2,
      categoryFilter: 'Web Development',
    },
    {
      id: 'ai-vision',
      title: 'AI & Computer Vision',
      description: 'Smart solutions with machine learning, automated image recognition pipelines & Optical Music Recognition.',
      icon: Cpu,
      categoryFilter: 'AI / ML',
    },
    {
      id: 'uiux-design',
      title: 'UI/UX & Design Solutions',
      description: 'Beautiful, accessible, and intuitive user experiences backed by structured design systems and Figma prototypes.',
      icon: Palette,
      categoryFilter: 'UI / UX',
    }
  ];

  const handleExplore = (filter) => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (onSelectService) {
      onSelectService(filter);
    }
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Grid: Left title + CTA, Right text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">
          
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#16C7B5] rounded-full" />
              <span className="text-xs font-bold text-[#16C7B5] uppercase tracking-wider">
                My Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11145C] tracking-tight">
              What I Do Best
            </h2>
            <p className="text-sm sm:text-base text-[#27324A]/80 max-w-xl">
              I offer a range of services to help you build, design and innovate modern digital products.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={() => handleExplore('All')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#11145C] hover:bg-[#181e6e] shadow-md shadow-[#11145C]/15 transition-all hover:scale-105 cursor-pointer"
            >
              <span>Explore All</span>
              <ArrowRight className="w-4 h-4 text-[#16C7B5]" />
            </button>
          </div>

        </div>

        {/* 3 Modern Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => handleExplore(service.categoryFilter)}
                className="bg-white rounded-2xl p-7 border border-[#E6EAF3] shadow-sm hover:shadow-xl hover:border-[#16C7B5]/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Service Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-[#EAF8F7] text-[#16C7B5] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#16C7B5] group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-extrabold text-[#11145C] tracking-tight mb-2.5 group-hover:text-[#16C7B5] transition-colors">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="text-xs sm:text-sm text-[#27324A]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Circular Arrow Button */}
                <div className="pt-6 mt-6 border-t border-[#F5F7FC] flex justify-end">
                  <div 
                    className="w-9 h-9 rounded-full bg-[#F5F7FC] group-hover:bg-[#11145C] text-[#11145C] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs"
                    aria-label={`Explore ${service.title}`}
                  >
                    <ArrowRight className="w-4 h-4 text-[#11145C] group-hover:text-[#16C7B5] transition-colors" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
