import { Website, usePublicSite, track, preview } from './website';
import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import AdminDashboard from './components/AdminDashboard';
import AllProjectsPage from './components/AllProjectsPage';
import { api } from './api/portfolioApi';
import './studio.css';

function useCollection(request) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ data: [], status: 'loading' });
  useEffect(() => {
    let active = true;
    request()
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Invalid collection');
        if (active) setResult({ data, status: 'ready' });
      })
      .catch(() => {
        if (active) setResult({ data: [], status: 'error' });
      });
    return () => {
      active = false;
    };
  }, [request, attempt]);
  return {
    ...result,
    retry: () => {
      setResult({ data: [], status: 'loading' });
      setAttempt((n) => n + 1);
    },
  };
}

function Portfolio({ hash }) {
  const reduced = useReducedMotion();
  const projects = useCollection(api.getProjects);
  const services = useCollection(api.getServices);
  const experiences = useCollection(api.getExperiences);
  const testimonials = useCollection(api.getTestimonials);
  const [project, setProject] = useState(null);
  const archive = hash === '#archive';
  const { site, draft } = usePublicSite(archive);
  if (draft.kind === 'services') site.hideServices = false;
  if (draft.kind === 'experiences' || draft.kind === 'testimonials')
    site.hideExperience = false;
  if (draft.kind === 'testimonials') site.hideTestimonials = false;
  const featured = projects.data.filter((p) => p.featured);
  const openProject = (p) => {
    track('project', p._id);
    setProject(p);
  };
  const previewList = (kind, rows) =>
    draft.kind === kind
      ? [draft.item, ...rows.filter((i) => i._id !== draft.item._id)]
      : rows;
  const servicesList = site.hideServices
    ? []
    : previewList('services', services.data);
  const section =
    draft.section ||
    {
      services: 'expertise',
      testimonials: 'quotes',
      experiences: 'experience',
    }[draft.kind];
  useEffect(() => {
    if (!section) return;
    let timer;
    function focusSection() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const first =
          draft.kind === 'services'
            ? document.querySelector('.capabilities article')
            : null;
        if (first) first.scrollIntoView({ block: 'center' });
        else document.getElementById(section)?.scrollIntoView();
      }, 150);
    }
    focusSection();
    window.addEventListener('resize', focusSection);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', focusSection);
    };
  }, [
    section,
    draft.kind,
    projects.status,
    services.status,
    experiences.status,
    testimonials.status,
  ]);
  const openPreview = preview && draft.project;

  useEffect(() => {
    if (reduced || project) return;
    const scroll = new Lenis({ autoRaf: true, lerp: 0.095 });
    // Let the browser handle route changes, smooth only links within this page.
    function navigate(event) {
      const href = event.target.closest('a')?.getAttribute('href');
      if (
        !href?.startsWith('#') ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const target = document.getElementById(href.slice(1));
      if (!target || (archive && href !== '#archive')) return;
      event.preventDefault();
      scroll.scrollTo(target, { duration: 1.3 });
    }
    document.addEventListener('click', navigate);
    return () => {
      document.removeEventListener('click', navigate);
      scroll.destroy();
    };
  }, [reduced, project, archive]);

  useEffect(() => {
    if (archive || !hash) window.scrollTo(0, 0);
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [archive, hash]);

  return (
    <Website.Provider value={site}>
      <MotionConfig reducedMotion="user">
        <div className="site">
          <Navbar
            services={servicesList}
            projects={featured}
            onOpen={openProject}
          />
          {archive ? (
            <AllProjectsPage {...projects} onOpen={openProject} />
          ) : (
            <main>
              <Hero featured={featured} />
              {!site.hideServices && <Services services={servicesList} />}
              <Projects
                {...projects}
                featured={featured}
                onOpen={openProject}
              />
              <About
                experiences={previewList('experiences', experiences.data)}
                testimonials={previewList('testimonials', testimonials.data)}
              />
            </main>
          )}
          <Footer />
          {(project || openPreview) && (
            <ProjectModal
              project={openPreview || project}
              onClose={() =>
                openPreview
                  ? parent.postMessage('close-study', location.origin)
                  : setProject(null)
              }
            />
          )}
        </div>
      </MotionConfig>
    </Website.Provider>
  );
}

export default function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const sync = () => setHash(location.hash);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  if (location.pathname === '/admin' || hash === '#admin') {
    return <AdminDashboard onBackToSite={() => location.assign('/')} />;
  }
  return <Portfolio hash={hash} />;
}
