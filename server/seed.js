import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Service from './models/Service.js';
import Experience from './models/Experience.js';
import Project from './models/Project.js';
import Testimonial from './models/Testimonial.js';

dotenv.config();

const servicesData = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Development',
    category: 'Engineering',
    description:
      'Architecting end-to-end responsive web applications with modern reactive frontends, resilient REST APIs, and optimized databases.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    mockupImg:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'aivision',
    title: 'AI & Computer Vision',
    category: 'Research & Systems',
    description:
      'Building intelligent image processing pipelines, Optical Music Recognition (OMR), and data-driven algorithmic models.',
    tags: ['Python', 'OpenCV', 'NumPy', 'MIR', 'Scikit-Learn'],
    mockupImg:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'uiux',
    title: 'UI/UX & Design Solutions',
    category: 'Creative',
    description:
      'Designing clean, accessible user interfaces, component libraries, and brand identity assets that engage users.',
    tags: ['Figma', 'Design Systems', 'Prototyping', 'Photoshop'],
    mockupImg:
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=700&q=80',
  },
];

const experienceData = [
  {
    organization: 'Jenesais (Pvt) Ltd',
    period: '2025 — Present',
    role: 'Designer',
    description: 'Freelance UI/UX work with a focus on research and design thinking.',
  },
  {
    organization: 'University of Peradeniya',
    period: '2023 — Present',
    role: 'BSc (Hons) Computer Science',
    description:
      'Studying a range of subjects including AI, Advanced Algorithms, and Software Engineering.',
  },
  {
    organization: 'Vibhava Social',
    period: '2024 — 2025',
    role: 'Head of Social Media',
    description:
      'Spearheaded Vibhava Social Media strategy, growing the platform through innovative campaigns.',
  },
];

const projectsData = [
  {
    id: 'luminalearn',
    title: 'LuminaLearn',
    subtitle: 'Smart Tuition & Institute Management Solution',
    category: 'Full-Stack MERN',
    tags: ['MERN Stack', 'MongoDB', 'React', 'Node.js', 'JWT Auth', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1000&q=80',
    description:
      'A production-oriented tuition management system built for physical coaching institutes, providing automated student attendance, fee tracking, and digital parent notifications.',
    githubUrl: 'https://github.com/thanukavishal/LuminaLearn',
    liveUrl: 'https://luminalearn-demo.vercel.app',
    featured: true,
  },
  {
    id: 'omr-to-midi',
    title: 'OMR-to-MIDI Pipeline',
    subtitle: 'Optical Music Recognition & Audio Synthesis',
    category: 'AI / Computer Vision',
    tags: ['Python', 'OpenCV', 'NumPy', 'MIDI', 'Computer Vision'],
    image:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=80',
    description:
      'An automated computer vision pipeline that reads sheet music images, detects staff lines and musical notation, and synthesizes playable MIDI files.',
    githubUrl: 'https://github.com/thanukavishal',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'campussphere',
    title: 'CampusSphere',
    subtitle: 'University Event & Club Management Portal',
    category: 'Full-Stack Web',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    description:
      'A centralized campus portal for student clubs to publish events, manage registrations, and coordinate volunteers.',
    githubUrl: 'https://github.com/thanukavishal',
    liveUrl: '',
    featured: true,
  },
];

const testimonialsData = [
  {
    quote:
      'Thanuka is a dedicated developer who delivers high-quality work. His problem-solving skills and creativity made our project a great success.',
    author: 'Rashmika Perera',
    role: 'Project Teammate',
    institution: 'Full-Stack Project Collaboration',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    quote:
      'Thanuka brings exceptional clarity and dedication to every software engineering endeavor. His ability to bridge theoretical computer science concepts with clean, functional code is truly commendable.',
    author: 'Academic Faculty & Project Mentor',
    role: 'Department of Computer Science',
    institution: 'University of Peradeniya',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    quote:
      "Working alongside Thanuka on the executive board has been a fantastic experience. His organizational leadership and eye for design consistently elevate our association's initiatives.",
    author: 'Executive Committee Member',
    role: 'Leadership Board',
    institution: 'Leo Club of UoP',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      Service.deleteMany({}),
      Experience.deleteMany({}),
      Project.deleteMany({}),
      Testimonial.deleteMany({}),
    ]);

    await Service.insertMany(servicesData);
    await Experience.insertMany(experienceData);
    await Project.insertMany(projectsData);
    await Testimonial.insertMany(testimonialsData);

    console.log(
      `Seeded: ${servicesData.length} services, ${experienceData.length} experiences, ${projectsData.length} projects, ${testimonialsData.length} testimonials.`
    );
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
