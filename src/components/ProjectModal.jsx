import StudyBlocks from './StudyBlocks';
import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Cover } from './Projects';

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const study = project.caseStudy || {};
  const sections = [
    ['Overview', study.overview],
    ['The problem', study.theProblem],
    ['The solution', study.theSolution],
    ['My contribution', study.myContribution],
    ['Technologies', study.technologies],
    ['Architecture', study.architecture],
    ['Key features', study.keyFeatures],
    ['Challenges', study.challenges],
    ['Result', study.result],
  ];
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      className="sheet project-sheet"
      aria-labelledby="case-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <button className="dismiss" onClick={onClose} aria-label="Close project">
        <X />
      </button>
      <article>
        <small>
          {[project.category, ...(project.tags || [])]
            .filter(Boolean)
            .join(' · ')}
        </small>
        <h2 id="case-title">{project.title}</h2>
        {project.subtitle && <h3>{project.subtitle}</h3>}
        <p>{project.description}</p>
        <div className="project-links">
          {[
            [project.liveUrl, 'Live site'],
            [project.githubUrl, 'GitHub'],
          ].map(
            ([url, label]) =>
              /^https?:\/\//i.test(url) && (
                <a
                  className="round"
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {label}
                  <ArrowUpRight />
                </a>
              ),
          )}
        </div>
        <Cover project={project} />
        {project.customStudy ? (
          <StudyBlocks blocks={project.blocks || []} />
        ) : (
          sections.map(([title, value]) =>
            value?.length ? (
              <section key={title}>
                <h3>{title}</h3>
                {Array.isArray(value) ? (
                  <ul>
                    {value.map((item, i) => (
                      <li key={i}>
                        {typeof item === 'string' ? (
                          item
                        ) : (
                          <>
                            <strong>{item.label}</strong> {item.detail}
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{value}</p>
                )}
              </section>
            ) : null,
          )
        )}
      </article>
    </dialog>
  );
}
