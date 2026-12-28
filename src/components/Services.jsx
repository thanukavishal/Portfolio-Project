import { useWebsite } from '../website';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Small wireframe illustrations share the same isometric projection.
function Wireframe({ index }) {
  const drawings = [
    <g transform="matrix(1 .22 0 1 26 22)">
      <rect width="144" height="94" rx="6" />
      <rect x="7" y="7" width="130" height="80" rx="2" />
      <path d="M7 22H137M17 15h2m6 0h2m6 0h2M17 34h40v23H17zM68 34h58M68 43h48M68 52h53M17 66h109M17 75h86M0 94l-12 10 144 0 12-10M-12 104v5h144l12-10v-5M132 104v5" />
    </g>,
    <g transform="matrix(.96 .26 0 1 65 9)">
      <rect width="74" height="119" rx="9" />
      <rect x="5" y="6" width="64" height="107" rx="6" />
      <path d="M28 12h18M28 107h18M14 26h46v37H14zM14 72h45M14 80h28M14 88h35M74 107l5-5V4Q79-5 70-5H14L6 0" />
      <circle cx="37" cy="45" r="11" />
    </g>,
    <g>
      {[
        [100, 35],
        [49, 100],
        [151, 100],
        [100, 126],
      ].map(([x, y]) => (
        <path
          key={x + '-' + y}
          transform={`translate(${x} ${y})`}
          d="M-25 0 0-14 25 0 0 14zM-25 0v25L0 39l25-14V0M0 14v25"
        />
      ))}
      <path d="M100 74v18l-26 09M100 92l26 9M100 92v20M74 35 25 63v37M126 35l49 28v37" />
    </g>,
    <g transform="translate(100,90)">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} rx="78" ry="32" transform={`rotate(${i * 15})`} />
      ))}
    </g>,
  ];
  return (
    <svg
      viewBox="0 0 200 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
    >
      {drawings[index % drawings.length]}
    </svg>
  );
}

export default function Services({ services }) {
  const site = useWebsite();
  return (
    <section id="expertise" className="expertise">
      <div className="split">
        <h2>What I do</h2>
        <div>
          <p>{site.expertise}</p>
          <a href="#projects" className="round">
            Selected work <ArrowRight />
          </a>
        </div>
      </div>
      {!!services.length && (
        <div className="capabilities">
          {services.map((service, i) => (
            <motion.article
              key={service._id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              viewport={{ once: true }}
            >
              <Wireframe index={i} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {!!service.tags?.length && (
                <small>{service.tags.join(' · ')}</small>
              )}
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
