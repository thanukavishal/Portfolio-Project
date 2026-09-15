import React, { useState } from 'react';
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
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'all-projects'
  const [activeProject, setActiveProject] = useState(null);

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
    <div className="min-h-screen bg-palette-canvas text-palette-navy font-sans selection:bg-palette-teal/20 selection:text-palette-navy">
      {/* Navbar with page routing and smooth scrolling */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
      />

      {/* Conditional Page Rendering */}
      {activePage === 'home' ? (
        <main>
          <Hero onExploreProjects={handleNavigateProjects} />
          <Services onSelectService={handleNavigateProjects} />
          <Experience />
          <WhyHireMe />
          <Projects 
            onOpenCaseStudy={(proj) => setActiveProject(proj)} 
            onNavigateAllProjects={() => {
              setActivePage('all-projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <Marquee />
          <Testimonials />
          <DiscussProject />
          <BlogSection />
        </main>
      ) : (
        <main>
          <AllProjectsPage 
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
