import { useWebsite } from '../website';
import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const steps = [
  [
    'Understand the problem',
    'I start with the people who will use the product. What are they trying to do, and where do they get stuck?',
  ],
  [
    'Prototype the interaction',
    'I sketch the main flow, build a small prototype, and check how it feels on a phone and a desktop.',
  ],
  [
    'Build and test',
    'I connect the interface to the API and database, then test the full journey, including slow connections and missing data.',
  ],
];

function Quotes({ items }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  return (
    <div id="quotes" className="quotes split">
      <div>
        {item.avatar ? (
          <img src={item.avatar} alt={item.author} loading="lazy" />
        ) : (
          'Testimonials'
        )}
      </div>
      <div aria-live="polite">
        <motion.figure
          key={item._id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <blockquote>“{item.quote}”</blockquote>
          <figcaption>
            {item.author}
            <br />
            <small>
              {[item.role, item.institution].filter(Boolean).join(', ')}
            </small>
          </figcaption>
        </motion.figure>
        {items.length > 1 && (
          <div className="flex gap-3">
            <button
              className="round"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((index + items.length - 1) % items.length)
              }
            >
              <ArrowLeft />
            </button>
            <button
              className="round"
              aria-label="Next testimonial"
              onClick={() => setIndex((index + 1) % items.length)}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function About({ experiences, testimonials }) {
  const site = useWebsite();
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ['74%', '0%', '-74%']);
  const y = useTransform(scrollYProgress, [0, 1], ['36%', '-36%']);
  return (
    <>
      <section hidden={site.hideAbout} id="about">
        <div className="portrait" ref={ref}>
          <motion.h2 style={reduced ? {} : { x }}>About me</motion.h2>
          <motion.img
            style={reduced ? {} : { y }}
            loading="lazy"
            src={site.portraitImage}
            alt={site.name}
          />
        </div>
        <div className="split">
          <h3>
            {site.name}
            <br />
            {site.location}
          </h3>
          <div>
            <p>{site.about}</p>
            <a
              className="round"
              href={site.resume}
              onClickCapture={() => track('resume')}
              target="_blank"
              rel="noreferrer"
            >
              View résumé <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section hidden={site.hideExperience} id="experience">
        <motion.h2
          initial={reduced ? false : { filter: 'blur(14px)', opacity: 0 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Experience &amp; education
        </motion.h2>
        {experiences.map((e) => (
          <article key={e._id}>
            <small>{e.period}</small>
            <h3>
              {e.role}
              <br />
              <small>{e.organization}</small>
            </h3>
            <p>{e.description}</p>
          </article>
        ))}
        {!experiences.length && (
          <article>
            <small>Education</small>
            <h3>{site.university}</h3>
            <p>{site.degree}</p>
          </article>
        )}
        <div className="split" id="process">
          <h2>How I work</h2>
          <div>
            {steps.map(([title, body]) => (
              <details key={title}>
                <summary>
                  {title}
                  <Plus />
                </summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
        </div>
        {!site.hideTestimonials && !!testimonials.length && (
          <Quotes items={testimonials} />
        )}
      </section>
    </>
  );
}
