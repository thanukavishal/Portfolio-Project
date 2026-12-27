import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { siReact, siFigma, siNodedotjs, siPython, siMongodb, siOpencv, siTailwindcss, siGit } from 'simple-icons';
import { personalInfo } from '../data/portfolioData';
import { Cover } from './Projects';

const stack = [siReact, siNodedotjs, siFigma, siPython, siMongodb, siOpencv, siGit, siTailwindcss];

function Crystal({ progress }) {
  const canvas = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let dispose, active = true;
    import('./crystal').then(({ mountCrystal }) => {
      if (active) dispose = mountCrystal(canvas.current, progress);
    }).catch(() => { /* Keep the original logo when WebGL is unavailable. */ });
    return () => { active = false; dispose?.(); };
  }, [reduced, progress]);
  return (
    <div className="crystal" aria-hidden="true">
      <canvas ref={canvas} />
      <img src="/assets/Thanuka_Vishal_logo_transparent.png" alt="" />
    </div>
  );
}

function Stack() {
  return (
    <div className="toolbelt" aria-label="Technologies">
      <div className="tool-track">
        {[0,1].map(n => <div className="tool-set" key={n} aria-hidden={n === 1}>
          {stack.map(icon => <span key={icon.slug}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
            {icon.title}
          </span>)}
        </div>)}
      </div>
    </div>
  );
}

function ReelFrame({ project, index, progress }) {
  const start = .58 + index * .16;
  const opacity = useTransform(progress, [start, start+.065], [0, 1]);
  const scale = useTransform(progress, [start-.06, start+.23], [1.13, 1]);
  return (
    <motion.div className="reel-frame" style={{ scale, opacity:index ? opacity : 1 }}>
      <Cover project={project} immersive />
    </motion.div>
  );
}

export default function Hero({ featured }) {
  const container = useRef(null);
  const reduced = useReducedMotion();
  const animate = featured.length > 0 && !reduced;
  const { scrollYProgress: progress } = useScroll({ target: container, offset: ['start start', animate ? 'end end' : 'end start'] });
  const opacity = useTransform(progress,[0,.33,.53],[1,.92,0]);
  const blur = useTransform(progress,[.06,.45],['blur(0px)','blur(11px)']);
  const rotate = useTransform(progress,[0,.5],[0,8]);
  const scale = useTransform(progress,[0,.48],[1,.62]);
  const fade = useTransform(progress,[0,.19],[1,0]);
  const reelScale = useTransform(progress,[.32,.62,1],[.32,.67,1]);
  const y = useTransform(progress,[.25,.62,1],['100%','4%','0%']);
  const radius = useTransform(progress,[.58,1],['40px','0px']);

  return (
    <section ref={container} className={animate ? 'opening with-reel' : 'opening'} id="home">
      <div className="pin">
        <motion.div className="intro" style={animate ? { opacity } : {}}>
          <motion.h1 style={animate ? {filter:blur, rotate, scale} : {}}>
            <span>Full-stack developer</span>{' '}<span>&amp; interface designer</span>
          </motion.h1>
          <Crystal progress={progress} />
          <motion.div className="hero-base" style={animate ? {opacity:fade} : {}}>
            <div className="bio-line">
              <div>
                <p className="availability"><i />Available for internships</p>
                <p>I’m {personalInfo.name}, a Computer Science undergraduate at the University of Peradeniya in Sri Lanka.</p>
              </div>
              <a className="down" href="#expertise" aria-label="Scroll to expertise"><ArrowDown /></a>
              <div className="social">
                <a href={personalInfo.github} aria-label="GitHub"><Github /></a>
                <a href={personalInfo.linkedin} aria-label="LinkedIn"><Linkedin /></a>
                <a href={'mailto:' + personalInfo.email} aria-label="Email"><Mail /></a>
              </div>
            </div>
            <Stack />
          </motion.div>
        </motion.div>
        {animate && <motion.a href="#projects" className="showreel" style={{scale:reelScale,y,borderRadius:radius}}
          aria-label="Explore selected work">
          {featured.slice(0,3).map((project,index) => <ReelFrame key={project._id} project={project} index={index} progress={progress} />)}
          <span>Selected work <ArrowUpRight /></span>
        </motion.a>}
      </div>
    </section>
  );
}
