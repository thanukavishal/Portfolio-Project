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
    request().then(data => {
      if (!Array.isArray(data)) throw new Error('Invalid collection');
      if (active) setResult({ data, status: 'ready' });
    }).catch(() => {
      if (active) setResult({ data: [], status: 'error' });
    });
    return () => { active = false; };
  }, [request, attempt]);
  return { ...result, retry: () => {
    setResult({ data: [], status: 'loading' });
    setAttempt(n => n + 1);
  }};
}

function Portfolio({ hash }) {
  const reduced = useReducedMotion();
  const projects = useCollection(api.getProjects);
  const services = useCollection(api.getServices);
  const experiences = useCollection(api.getExperiences);
  const testimonials = useCollection(api.getTestimonials);
  const [project, setProject] = useState(null);
  const archive = hash === '#archive';
  const featured = projects.data.filter(p => p.featured);

  useEffect(() => {
    if (reduced || project) return;
    const scroll = new Lenis({ autoRaf: true, lerp: .095 });
    // Let the browser handle route changes, smooth only links within this page.
    function navigate(event) {
      const href = event.target.closest('a')?.getAttribute('href');
      if (!href?.startsWith('#') || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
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
    if (archive || !hash) window.scrollTo(0,0);
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [archive, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <Navbar services={services.data} projects={featured} onOpen={setProject} />
        {archive ? <AllProjectsPage {...projects} onOpen={setProject} /> : (
          <main>
            <Hero featured={featured} />
            <Services services={services.data} />
            <Projects {...projects} featured={featured} onOpen={setProject} />
            <About experiences={experiences.data} testimonials={testimonials.data} />
          </main>
        )}
        <Footer />
        {project && <ProjectModal project={project} onClose={() => setProject(null)} />}
      </div>
    </MotionConfig>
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
