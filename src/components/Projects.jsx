import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function Cover({ project, immersive = false }) {
  const [failed, setFailed] = useState(null);
  if (project.image && failed !== project.image) {
    return <>
      {immersive && <img className="image-backdrop" loading="lazy" src={project.image} alt="" />}
      <img loading="lazy" src={project.image} alt={project.title} onError={() => setFailed(project.image)} />
    </>;
  }
  return <div className="cover-art">{project.title}</div>;
}

export function Status({ status, retry, children }) {
  if (status === 'ready') return children;
  return <p role="status" className="load-note">{status === 'loading' ? 'Loading projects…' :
    <>Projects are temporarily unavailable. <button onClick={retry}>Try again ↗</button></>}</p>;
}

function Feature({ project, onOpen, last }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: progress } = useScroll({target:ref, offset:['start end','end start']});
  const scale = useTransform(progress,[0,.5,1],[1.14,1,1.05]);
  const filter = useTransform(progress,[0,.31,.57,.88],['blur(6px)','blur(0px)','blur(0px)','blur(9px)']);
  const opacity = useTransform(progress,[0,.31,.56,.94],[.55,1,1,.22]);
  const y = useTransform(progress,[.5,1],['0%','66%']);
  const open = () => onOpen(project);
  return (
    <article className="feature-slot" ref={ref}>
      <motion.div className="feature" style={last || reduced ? {} : { y, opacity }}>
        <motion.div className="caption" style={reduced ? {} : {filter}}>
          <div>
            {project.subtitle && <p>{project.title}</p>}
            <h3>{project.subtitle || project.title}</h3>
            <p className="synopsis">{project.description}</p>
          </div>
          <div>
            {project.caseStudy?.result && <p className="result">{project.caseStudy.result}</p>}
            <button className="round" onClick={open}>View project <ArrowUpRight /></button>
          </div>
        </motion.div>
        <button className="work-image" onClick={open} aria-label={'Open ' + project.title}>
          <motion.div className="work-media" style={reduced ? {} : {scale}}><Cover project={project} immersive /></motion.div>
          {project.category && <span className="category">{project.category}</span>}
          <span className="tag-set">{project.tags?.slice(0,3).map(tag => <span key={tag}>{tag}</span>)}</span>
        </button>
      </motion.div>
    </article>
  );
}

export default function Projects({ data, status, retry, featured, onOpen }) {
  return (
    <section id="projects" aria-label="Selected work">
      <Status status={status} retry={retry}>
        {featured.map((project, i) => <Feature key={project._id} project={project} onOpen={onOpen} last={i === featured.length-1} />)}
        <div className="work-exit">
          <h2>{data.length ? 'Explore all my projects' : 'No published projects yet.'}</h2>
          <a className="round solid" href="#archive">All projects ({data.length}) <ArrowRight /></a>
        </div>
      </Status>
    </section>
  );
}
