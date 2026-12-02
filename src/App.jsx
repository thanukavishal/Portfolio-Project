import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Experience from './components/Experience';
import WhyHireMe from './components/WhyHireMe';
import Projects from './components/Projects';
import AllProjectsPage from './components/AllProjectsPage';
import Marquee from './components/Marquee';
import Testimonials from './components/Testimonials';
import DiscussProject from './components/DiscussProject';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import AdminDashboard from './components/AdminDashboard';
import { api } from './api/portfolioApi';

export default function App() {
  const isAdminRoute = () =>
    window.location.pathname === '/admin' || window.location.hash === '#admin';

  const [activePage, setActivePage] = useState(isAdminRoute() ? 'admin' : 'home'); // 'home' | 'all-projects' | 'admin'
  const [activeProject, setActiveProject] = useState(null);

  const [services, setServices] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  const fetchPortfolioData = useCallback(async () => {
    try {
      const [srv, exp, proj, test] = await Promise.all([
        api.getServices(),
        api.getExperiences(),
        api.getProjects(),
        api.getTestimonials(),
      ]);
      setServices(srv);
      setExperiences(exp);
      setProjects(proj);
      setTestimonials(test);
    } catch (err) {
      // Fallback to static data in components if backend is unreachable
      console.warn('Backend API unavailable, using static fallback data:', err.message);
    }
  }, []);

  useEffect(() => {
    fetchPortfolioData();

    const handlePopState = () => {
      setActivePage(isAdminRoute() ? 'admin' : 'home');
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, [fetchPortfolioData]);

  if (activePage === 'admin') {
    return (
      <AdminDashboard
        onBackToSite={() => {
          window.history.pushState({}, '', '/');
          setActivePage('home');
        }}
        onDataUpdated={fetchPortfolioData}
      />
    );
  }

  const featuredProjectsList = projects.filter((p) => p.featured);

  const handleNavigateProjects = () => {
    const el = document.getElementById('projects');
    if (el && activePage === 'home') {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActivePage('home');
      setTimeout(() => {
        const target = document.getElementById('projects');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B1A] text-slate-100 font-sans selection:bg-[#16C7B5]/30 selection:text-white">
      {/* Navbar with page routing and smooth scrolling */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
      />

      {/* Conditional Page Rendering */}
      {activePage === 'home' ? (
        <main>
          <Hero onExploreProjects={handleNavigateProjects} />
          <Services onSelectService={handleNavigateProjects} services={services} />
          <Experience experiences={experiences} />
          <Projects 
            projects={featuredProjectsList}
            onOpenCaseStudy={(proj) => setActiveProject(proj)} 
            onNavigateAllProjects={() => {
              setActivePage('all-projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <Testimonials testimonials={testimonials} />
          <DiscussProject />
        </main>
      ) : (
        <main>
          <AllProjectsPage 
            projects={projects}
            onBackToHome={() => {
              setActivePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenCaseStudy={(proj) => setActiveProject(proj)}
          />
        </main>
      )}

      {/* Footer matching reference layout without newsletter */}
      <Footer onNavigatePage={setActivePage} />

      {/* Deep-Dive Case Study Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}
