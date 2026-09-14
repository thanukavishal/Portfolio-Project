import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Currently from './components/Currently';
import About from './components/About';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#0a0f1d] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/25 selection:text-cyan-200">
      {/* Navigation */}
      <Navbar />

      {/* Main Single-Page Sections */}
      <main className="flex-1">
        <Hero />
        <Currently />
        <About />
        <Projects onOpenCaseStudy={(proj) => setActiveProject(proj)} />
        <Skills />
        <Experience />
        <Education />
        <ResumeSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* In-depth Project Case Study Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}
