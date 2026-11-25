import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import portraitImg from '../assets/Thanuka_vishal.png';

export default function Hero({ onExploreProjects }) {
  const techStack = [
    {
      name: 'React',
      icon: (
        <svg className="w-5 h-5 text-[#00D8FF]" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
          <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
          <g stroke="#00D8FF" strokeWidth="1">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      )
    },
    {
      name: 'Node.js',
      icon: (
        <svg className="w-5 h-5 text-[#5FA04E]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339c.082.045.197.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.192-.137-.242l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.075 6.68c-.085.049-.139.145-.139.241v10.15c0 .097.054.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675c-.57-.329-.922-.945-.922-1.604V6.921c0-.659.353-1.275.922-1.603l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.57.329.924.944.924 1.603v10.15c0 .659-.354 1.273-.924 1.604l-8.794 5.078c-.281.162-.6.246-.926.246zM19.099 13.993c0-1.9-1.284-2.406-3.987-2.763-2.731-.361-3.009-.548-3.009-1.187 0-.528.235-1.233 2.258-1.233 1.807 0 2.473.389 2.747 1.607.024.115.129.199.247.199h1.141c.071 0 .138-.031.186-.081.048-.054.074-.123.067-.196-.177-2.098-1.571-3.076-4.388-3.076-2.508 0-4.004 1.058-4.004 2.833 0 1.925 1.488 2.457 3.895 2.695 2.88.282 3.103.703 3.103 1.269 0 .983-.789 1.402-2.642 1.402-2.327 0-2.839-.584-3.011-1.742-.02-.124-.126-.215-.253-.215h-1.137c-.141 0-.254.112-.254.253 0 1.482.806 3.248 4.655 3.248 3.528 0 5.126-1.097 5.126-3.014z" />
        </svg>
      )
    },
    {
      name: 'Python',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path
            fill="#3776AB"
            d="M11.91 2c-3.1 0-5.02.26-5.02 1.55v2.85h5.02v.78H4.66C3.25 7.18 2 8.46 2 10.65c0 2.2 1.15 3.38 2.66 3.38h1.56v-2.18c0-1.63 1.38-3.08 3.08-3.08h5.03c1.4 0 2.53-1.15 2.53-2.55V3.55C16.86 2.26 15.01 2 11.91 2zm-1.54 1.52a.77.77 0 1 1 0 1.54.77.77 0 0 1 0-1.54z"
          />
          <path
            fill="#FFD438"
            d="M12.09 22c3.1 0 5.02-.26 5.02-1.55v-2.85h-5.02v-.78h7.25c1.41 0 2.66-1.28 2.66-3.47 0-2.2-1.15-3.38-2.66-3.38h-1.56v2.18c0 1.63-1.38 3.08-3.08 3.08H9.67c-1.4 0-2.53 1.15-2.53 2.55v2.67c0 1.29 1.85 1.55 4.95 1.55zm1.54-1.52a.77.77 0 1 1 0-1.54.77.77 0 0 1 0 1.54z"
          />
        </svg>
      )
    },
    {
      name: 'Java',
      icon: (
        <svg className="w-5 h-5 text-[#E76F00]" viewBox="0 0 640 640" fill="currentColor">
          <path d="M405.8 376.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3c-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1m-85.4-32.1c-19-42.7-83.1-80.2 0-145.8c103.7-81.8 50.5-135 50.5-135c21.5 84.5-75.6 110.1-110.7 162.6c-23.9 35.9 11.7 74.4 60.2 118.2M435 168.6c.1 0-175.2 43.8-91.5 140.2c24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9c-26.9-37.8-47.5-56.6 64.1-121.3m-6.1 270.5c-.5 1-1.2 1.8-2 2.6c128.3-33.7 81.1-118.9 19.8-97.3c-3.3 1.2-6.2 3.4-8.2 6.3c3.6-1.3 7.3-2.3 11-3c31-6.5 75.5 41.5-20.6 91.4m47.1 62.3s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6.7c-18.3-7.9 16-19 26.8-21.3c11.2-2.4 17.7-2 17.7-2c-20.3-14.3-131.3 28.1-56.4 40.2C360.8 573.4 529 525.3 476 501.4M252.5 460c-78.7 22 47.9 67.4 148.1 24.5q-14.7-5.7-28.2-13.8c-44.7 8.5-65.4 9.1-106 4.5c-33.5-3.8-13.9-15.2-13.9-15.2m179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6c0-.1 11.8 9.7 72.4 13.6c92.2 5.9 233.8-3.3 237.1-46.9c0 0-6.4 16.5-76.2 29.7M388.7 417c-59.2 11.4-93.5 11.1-136.8 6.6c-33.5-3.5-11.6-19.7-11.6-19.7c-86.8 28.8 48.2 61.4 169.5 25.9c-7.8-2.8-15-7.1-21.1-12.8" />
        </svg>
      )
    },
    {
      name: 'MySQL',
      icon: (
        <svg className="w-5 h-5 text-[#00758F]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z" />
        </svg>
      )
    },
    {
      name: 'MongoDB',
      icon: (
        <svg className="w-5 h-5 text-[#47A248]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
        </svg>
      )
    },
    {
      name: 'R',
      icon: (
        <svg className="w-5 h-5 text-[#276DC3]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.746c-6.627 0-12 3.599-12 8.037 0 3.897 4.144 7.144 9.64 7.88V16.26c-2.924-.915-4.925-2.755-4.925-4.877 0-3.035 4.084-5.494 9.12-5.494 5.038 0 8.757 1.683 8.757 5.494 0 1.976-.999 3.379-2.662 4.272.09.066.174.128.258.216.169.149.25.363.372.544 2.128-1.45 3.44-3.437 3.44-5.631 0-4.44-5.373-8.038-12-8.038zm-2.111 4.99v13.516l4.093-.002-.002-5.291h1.1c.225 0 .321.066.549.25.272.22.715.982.715.982l2.164 4.063 4.627-.002-2.864-4.826s-.086-.193-.265-.383a2.22 2.22 0 00-.582-.416c-.422-.214-1.149-.434-1.149-.434s3.578-.264 3.578-3.826c0-3.562-3.744-3.63-3.744-3.63zm4.127 2.93l2.478.002s1.149-.062 1.149 1.127c0 1.165-1.149 1.17-1.149 1.17h-2.478zm1.754 6.119c-.494.049-1.012.079-1.54.088v1.807a16.622 16.622 0 002.37-.473l-.471-.891s-.108-.183-.248-.394c-.039-.054-.08-.098-.111-.137z" />
        </svg>
      )
    },
    {
      name: 'C++',
      icon: (
        <svg className="w-5 h-5 text-[#00599C]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" />
        </svg>
      )
    },
    {
      name: 'Figma',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" fill="#0ACF83" />
          <path d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" fill="#A259FF" />
          <path d="M4 4c0-2.208 1.792-4 4-4h4v8H8C5.792 8 4 6.208 4 4z" fill="#F24E1E" />
          <path d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" fill="#FF7262" />
          <circle cx="16" cy="12" r="4" fill="#1ABCFE" />
        </svg>
      )
    },
    {
      name: 'Photoshop',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <rect x="1" y="1" width="22" height="22" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
          <text x="12" y="16.5" textAnchor="middle" fill="#31A8FF" fontSize="11" fontWeight="800" fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif">Ps</text>
        </svg>
      )
    },
    {
      name: 'Illustrator',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <rect x="1" y="1" width="22" height="22" rx="4.5" fill="#330000" stroke="#FF9A00" strokeWidth="1.5" />
          <text x="12" y="16.5" textAnchor="middle" fill="#FF9A00" fontSize="11" fontWeight="800" fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif">Ai</text>
        </svg>
      )
    },
    {
      name: 'After Effects',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <rect x="1" y="1" width="22" height="22" rx="4.5" fill="#00005B" stroke="#9999FF" strokeWidth="1.5" />
          <text x="12" y="16.5" textAnchor="middle" fill="#9999FF" fontSize="11" fontWeight="800" fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif">Ae</text>
        </svg>
      )
    },
    {
      name: 'Premiere Pro',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <rect x="1" y="1" width="22" height="22" rx="4.5" fill="#240024" stroke="#EA77FF" strokeWidth="1.5" />
          <text x="12" y="16.5" textAnchor="middle" fill="#EA77FF" fontSize="11" fontWeight="800" fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif">Pr</text>
        </svg>
      )
    }
  ];

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#080B1A]">

      {/* Subtle organic background ambient glow */}
      <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-[#16C7B5]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-[#13193A]/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Desktop 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Heading, intro, CTAs, tech stack */}
          <div className="lg:col-span-7 space-y-6 text-left">

            {/* Confident, Prominent Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold text-white tracking-tight leading-[1.08] font-sans">
                Thanuka Vishal
              </h1>
              <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#16C7B5] tracking-tight leading-[1.12] font-sans">
                Full-Stack Developer & <br />
                <span className="text-[#16C7B5]">Designer</span>
              </h2>
            </div>

            {/* Professional Introduction Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed pt-1">
              I build innovative web applications, explore the power of AI, and turn creative ideas into impactful solutions.
            </p>

            {/* Action Buttons: View My Work & Let's Talk */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-[#080B1A] bg-[#16C7B5] hover:bg-[#24E0CC] shadow-lg shadow-[#16C7B5]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 text-[#080B1A]" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#0F142D] hover:bg-[#13193A] border border-[#1F2752] shadow-sm hover:shadow-md hover:border-[#16C7B5]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Let's Talk</span>
                <MessageSquare className="w-4 h-4 text-[#16C7B5]" />
              </a>
            </div>

            {/* Compact Technology Stack */}
            <div className="pt-6 border-t border-[#1F2752] max-w-2xl">
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                {techStack.map((tech, idx) => (
                  <div key={tech.name} className="flex items-center">
                    <div
                      className="w-10 h-10 rounded-xl bg-[#0F142D] border border-[#1F2752] shadow-xs flex items-center justify-center hover:scale-110 hover:border-[#16C7B5] hover:bg-[#13193A] transition-all cursor-default"
                      title={tech.name}
                    >
                      {tech.icon}
                    </div>
                    {/* Subtle divider before design tools */}
                    {idx === 7 && (
                      <div className="w-[1px] h-6 bg-[#1F2752] mx-2 hidden sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Clean Cutout Editorial Portrait with Subtle Teal Back-Glow */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[420px] sm:max-w-[480px] flex items-center justify-center">

              {/* Subtle diffused teal lighting behind the silhouette */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[380px] sm:w-[360px] sm:h-[440px] bg-[#16C7B5]/15 rounded-full blur-3xl pointer-events-none -z-0" />
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[240px] bg-[#16C7B5]/20 rounded-full blur-2xl pointer-events-none -z-0" />

              {/* Thanuka's Portrait: Clean cutout with subtle rim-shadow and smooth fade at bottom */}
              <div className="relative z-10 w-full flex justify-center">
                <img
                  src={portraitImg}
                  alt="Thanuka Vishal - Full-Stack & AI Developer"
                  className="w-[100%] sm:w-[96%] max-w-[420px] h-auto object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.7)] hover:scale-[1.01] transition-transform duration-500"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)'
                  }}
                />
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Smooth bottom curve transition into next section */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg className="relative block w-full h-8 sm:h-12 text-[#0B0F24]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C300,90 900,90 1200,0 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>

    </section>
  );
}
