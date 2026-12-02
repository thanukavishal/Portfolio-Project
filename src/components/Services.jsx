import React from 'react';
import { ArrowRight, Code2, Palette, Brush } from 'lucide-react';

export default function Services({ onSelectService, services: propServices }) {
  const defaultServices = [
    {
      id: 'fullstack',
      title: 'Full-Stack Web Development',
      description: 'I provide end-to-end full-stack web development services to create seamless, intuitive, and visually appealing user experiences. My process includes user research, wireframing, prototyping, and usability testing to ensure your product stands out in the market.',
      icon: Code2,
      categoryFilter: 'Web Development',
    },
    {
      id: 'uiux-design',
      title: 'UI/UX & Design Solutions',
      description: 'I provide end-to-end UI/UX design services to create seamless, intuitive, and visually appealing user experiences. My process includes user research, wireframing, prototyping, and usability testing to ensure your product stands out in the market.',
      icon: Palette,
      categoryFilter: 'UI / UX',
    },
    {
      id: 'graphicdesign',
      title: 'Graphic Designing',
      description: 'I offer professional graphic design services to help you create visually stunning and impactful designs for your brand. My services include logo design, branding, marketing materials, social media graphics, and more.',
      icon: Brush,
      categoryFilter: 'Graphic Design',
    },
  ];

  const iconList = [Code2, Palette, Brush];
  const services = (propServices && propServices.length > 0 ? propServices : defaultServices).map(
    (s, idx) => ({
      ...s,
      icon: s.icon || iconList[idx % iconList.length],
    })
  );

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
    <section id="services" className="py-20 lg:py-24 bg-[#0B0F24] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header Grid: Left title + CTA, Right text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">

          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="text-xs font-bold text-[#16C7B5] uppercase tracking-wider">
                My Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              What I Do Best
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              I offer high quality services to help you build, design and innovate modern digital products.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={() => handleExplore('All')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#0F142D] hover:bg-[#13193A] border border-[#1F2752] hover:border-[#16C7B5]/50 shadow-md transition-all hover:scale-105 cursor-pointer"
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
                className="bg-[#0F142D] rounded-2xl p-7 border border-[#1F2752] shadow-sm hover:shadow-2xl hover:border-[#16C7B5]/50 hover:bg-[#13193A] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Service Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-[#16C7B5]/12 text-[#16C7B5] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#16C7B5] group-hover:text-[#080B1A] transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-extrabold text-white tracking-tight mb-2.5 group-hover:text-[#16C7B5] transition-colors">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Circular Arrow Button */}
                <div className="pt-6 mt-6 border-t border-[#1F2752] flex justify-end">
                  <div
                    className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-[#16C7B5] text-slate-300 group-hover:text-[#080B1A] flex items-center justify-center transition-all duration-300 shadow-xs"
                    aria-label={`Explore ${service.title}`}
                  >
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#080B1A] transition-colors" />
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
