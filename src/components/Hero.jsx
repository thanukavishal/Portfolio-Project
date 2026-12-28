import { useWebsite } from '../website';
import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  siReact,
  siFigma,
  siNodedotjs,
  siPython,
  siMongodb,
  siOpencv,
  siTailwindcss,
  siGit,
} from 'simple-icons';

import { Cover } from './Projects';

const stack = [
  siReact,
  siNodedotjs,
  siFigma,
  siPython,
  siMongodb,
  siOpencv,
  siGit,
  siTailwindcss,
];

function Crystal({ progress }) {
  const { speed = 1, glow = 1 } = useWebsite();
  const canvas = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let dispose,
      active = true;
    import('./crystal')
      .then(({ mountCrystal }) => {
        if (active)
          dispose = mountCrystal(canvas.current, progress, speed, glow);
      })
      .catch(() => {
        /* Keep the original logo when WebGL is unavailable. */
      });
    return () => {
      active = false;
      dispose?.();
    };
  }, [reduced, progress, speed, glow]);
  return (
    <div className="crystal" aria-hidden="true">
      <canvas ref={canvas} />
      <img src="/assets/Thanuka_Vishal_logo_transparent.png" alt="" />
    </div>
  );
}

function Stack() {
  const names = useWebsite()
    .tools.split(',')
    .map((n) => n.trim())
    .filter(Boolean);
  const icons = names.map(
    (title) =>
      stack.find((s) => s.title.toLowerCase() === title.toLowerCase()) || {
        title,
        slug: title,
      },
  );
  return (
    <div className="toolbelt" aria-label="Technologies">
      <div className="tool-track">
        {[0, 1].map((n) => (
          <div className="tool-set" key={n} aria-hidden={n === 1}>
            {icons.map((icon, i) => (
              <span key={i}>
                {icon.path && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={icon.path} />
                  </svg>
                )}
                {icon.title}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ReelFrame({ project, index, progress }) {
  const start = 0.58 + index * 0.16;
  const opacity = useTransform(progress, [start, start + 0.065], [0, 1]);
  const scale = useTransform(progress, [start - 0.06, start + 0.23], [1.13, 1]);
  return (
    <motion.div
      className="reel-frame"
      style={{ scale, opacity: index ? opacity : 1 }}
    >
      <Cover project={project} immersive />
    </motion.div>
  );
}

export default function Hero({ featured }) {
  const site = useWebsite();
  const container = useRef(null);
  const reduced = useReducedMotion();
  const animate = featured.length > 0 && !reduced && !site.hideReel;
  const { scrollYProgress: progress } = useScroll({
    target: container,
    offset: ['start start', animate ? 'end end' : 'end start'],
  });
  const opacity = useTransform(progress, [0, 0.33, 0.53], [1, 0.92, 0]);
  const blur = useTransform(
    progress,
    [0.06, 0.45],
    ['blur(0px)', 'blur(11px)'],
  );
  const rotate = useTransform(progress, [0, 0.5], [0, 8]);
  const scale = useTransform(progress, [0, 0.48], [1, 0.62]);
  const fade = useTransform(progress, [0, 0.19], [1, 0]);
  const reelScale = useTransform(progress, [0.32, 0.62, 1], [0.32, 0.67, 1]);
  const y = useTransform(progress, [0.25, 0.62, 1], ['100%', '4%', '0%']);
  const radius = useTransform(progress, [0.58, 1], ['40px', '0px']);

  return (
    <section
      ref={container}
      className={animate ? 'opening with-reel' : 'opening'}
      id="home"
    >
      <div className="pin">
        <motion.div className="intro" style={animate ? { opacity } : {}}>
          <motion.h1 style={animate ? { filter: blur, rotate, scale } : {}}>
            <span>{site.headline}</span> <span>{site.tagline}</span>
          </motion.h1>
          {site.logo ? (
            <div className="crystal">
              <img style={{ objectFit: 'contain' }} src={site.logo} alt="" />
            </div>
          ) : (
            <Crystal progress={progress} />
          )}
          <motion.div
            className="hero-base"
            style={animate ? { opacity: fade } : {}}
          >
            <div className="bio-line">
              <div>
                <p className="availability">
                  <i />
                  {site.availability}
                </p>
                <p>{site.intro}</p>
              </div>
              <a
                className="down"
                href={site.hideServices ? '#projects' : '#expertise'}
                aria-label="Scroll down"
              >
                <ArrowDown />
              </a>
              <div className="social">
                <a href={site.github} aria-label="GitHub">
                  <Github />
                </a>
                <a href={site.linkedin} aria-label="LinkedIn">
                  <Linkedin />
                </a>
                <a href={'mailto:' + site.email} aria-label="Email">
                  <Mail />
                </a>
              </div>
            </div>
            {!site.hideTools && <Stack />}
          </motion.div>
        </motion.div>
        {animate && (
          <motion.a
            href="#projects"
            className="showreel"
            style={{ scale: reelScale, y, borderRadius: radius }}
            aria-label="Explore selected work"
          >
            {featured.slice(0, 3).map((project, index) => (
              <ReelFrame
                key={project._id}
                project={project}
                index={index}
                progress={progress}
              />
            ))}
            <span>
              Selected work <ArrowUpRight />
            </span>
          </motion.a>
        )}
      </div>
    </section>
  );
}
