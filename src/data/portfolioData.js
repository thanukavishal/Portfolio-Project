import thanukaPhoto01 from '../assets/Thanuka_vishal_01.png';
import thanukaPhoto02 from '../assets/Thanuka_vishal_02.jpg';

export const personalInfo = {
  name: "Thanuka Vishal",
  title: "Full-Stack & AI Developer",
  roleDetail: "Computer Science Undergraduate • UI/UX Enthusiast",
  greeting: "Hello!",
  heroQuote: "Thanuka's practical engineering and creative problem-solving build scalable solutions that make a real difference. Highly recommended.",
  experienceYears: "4+",
  experienceSubtitle: "Years Coding & Computing",
  university: "University of Peradeniya",
  degree: "BSc (Hons.) in Computer Science",
  location: "Kandy, Sri Lanka",
  email: "thanukavishal@gmail.com",
  phone: "+94 77 123 4567",
  github: "https://github.com/thanukavishal",
  linkedin: "https://linkedin.com/in/thanuka-vishal",
  // Authentic Portfolio Portraits
  portraitImage: thanukaPhoto01,
  secondaryPortrait: thanukaPhoto02,
  photos: {
    studioFormal: thanukaPhoto01,
    campusTech: thanukaPhoto02,
  },
};

export const servicesData = [
  {
    id: "fullstack",
    title: "Full-Stack Web Dev",
    category: "Engineering",
    description: "Architecting end-to-end responsive web applications with modern reactive frontends, resilient REST APIs, and optimized databases.",
    tags: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    mockupImg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "aivision",
    title: "AI & Computer Vision",
    category: "Research & Systems",
    description: "Building intelligent image processing pipelines, Optical Music Recognition (OMR), and data-driven algorithmic models.",
    tags: ["Python", "OpenCV", "NumPy", "MIR", "Scikit-Learn"],
    mockupImg: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "uiux",
    title: "UI/UX & Design Systems",
    category: "Creative",
    description: "Designing clean, accessible user interfaces, component libraries, and brand identity assets that engage users.",
    tags: ["Figma", "Design Systems", "Prototyping", "Photoshop"],
    mockupImg: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=700&q=80",
  }
];

export const experienceData = [
  {
    organization: "Leo Club — University of Peradeniya",
    period: "2024 — Present",
    role: "Vice President",
    description: "Overseeing university-wide community service initiatives, managing cross-functional student committees, and coordinating leadership development programs."
  },
  {
    organization: "Vibhava Literary Association",
    period: "2023 — Present",
    role: "Lead Designer",
    description: "Directing visual branding and creative layouts for premier university literary publications, promotional media campaigns, and cultural exhibitions."
  },
  {
    organization: "Road to Rights",
    period: "2023 — 2024",
    role: "Volunteer Designer",
    description: "Created high-visibility advocacy graphics and digital media campaigns empowering youth civic engagement and human rights awareness."
  },
  {
    organization: "University of Peradeniya",
    period: "2023 — Present",
    role: "Academic Software & AI Projects",
    description: "Developed comprehensive software systems including full-stack portals, algorithmic benchmarks, and Optical Music Recognition computer vision pipelines."
  }
];

export const whyHireMeStats = {
  title: "Why Hire me?",
  description: "As a Computer Science undergraduate at the University of Peradeniya, I combine deep algorithmic foundations with practical full-stack engineering and visual design sensibilities. I learn fast, take ownership of complex challenges, and build reliable software that delivers measurable value.",
  stats: [
    { value: "15+", label: "Projects Completed" },
    { value: "90%+", label: "OMR Note Accuracy" },
  ],
  subpoints: [
    "Proven full-stack engineering across MERN & Python ecosystems",
    "Creative eye for typography, layout hierarchy, and user experience",
    "Strong leadership experience as Vice President of UoP Leo Club"
  ]
};

export const featuredProjects = [
  {
    id: "luminalearn",
    title: "LuminaLearn",
    subtitle: "Smart Tuition & Institute Management Solution",
    category: "Full-Stack MERN",
    tags: ["MERN Stack", "MongoDB", "React", "Node.js", "JWT Auth", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1000&q=80",
    description: "A production-oriented tuition management system built for physical coaching institutes, providing automated student attendance, fee tracking, and digital parent notifications.",
    githubUrl: "https://github.com/thanukavishal/LuminaLearn",
    liveUrl: "https://luminalearn-demo.vercel.app",
    caseStudy: {
      overview: "LuminaLearn is a comprehensive management system designed to streamline day-to-day administrative operations for private tutoring centers. It replaces manual paper attendance registers and cash ledgers with a unified real-time dashboard for administrators, instructors, and students.",
      theProblem: "Physical tuition institutes suffer from administrative bottlenecks: taking attendance manually delays classes by 15-20 minutes, tuition fee tracking is vulnerable to human error, and informing parents of changes is slow.",
      theSolution: "A centralized web platform providing instant barcode/QR student check-in, real-time monthly payment reconciliation, batch announcements, and analytical attendance reports.",
      myContribution: [
        "Architected modular Node.js/Express REST APIs with tokenized JWT authentication and role-based permissions.",
        "Designed normalized MongoDB schemas for student records, enrollment batches, and monthly fee logs.",
        "Developed responsive React frontend with Tailwind CSS featuring automated QR code scanning and printable receipts."
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS", "Axios"],
      architecture: [
        { label: "Frontend", detail: "React SPA with component modularity & responsive Tailwind styling" },
        { label: "API Gateway", detail: "Express REST API with JWT verification & input sanitization" },
        { label: "Database Layer", detail: "MongoDB Atlas with indexing on student IDs & payment states" },
        { label: "Notification", detail: "Automated webhook & alert dispatchers for fee status updates" }
      ],
      keyFeatures: [
        "Role-Based Access Control (Admin / Teacher / Student)",
        "Automated QR/Barcode Check-in Scanner",
        "Monthly Fee Tracking & Payment Ledger",
        "Broadcast Announcements & Batch Scheduling",
        "Real-Time Analytics Dashboard"
      ],
      challenges: "Handling rapid bursts of student attendance check-ins during peak start times. Resolved by optimizing MongoDB write operations with atomic updates and client-side debounce buffering.",
      result: "Demonstrated an 80% reduction in attendance check-in time and established complete financial auditability for institute administrators."
    }
  },
  {
    id: "omr-to-midi",
    title: "Sheet Music → MIDI Converter",
    subtitle: "Optical Music Recognition & Audio Synthesis Pipeline",
    category: "AI / Computer Vision",
    tags: ["Python", "OpenCV", "NumPy", "Computer Vision", "MIDI Synthesis", "Music Theory"],
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    description: "An end-to-end computer vision pipeline that isolates musical notation from scanned sheet scores, calculates pitch and duration coordinates, and exports playable MIDI files.",
    githubUrl: "https://github.com/thanukavishal/Sheet-Music-to-MIDI",
    liveUrl: "https://github.com/thanukavishal/Sheet-Music-to-MIDI",
    caseStudy: {
      overview: "An Optical Music Recognition (OMR) software system developed to bridge printed paper music scores with modern digital synthesizers, converting static images into playable audio files.",
      theProblem: "Transcribing printed sheet music into music production software is tedious and labor-intensive. Existing commercial software is costly and acts as a closed black box.",
      theSolution: "A custom Python and OpenCV computer vision pipeline that binarizes scanned score images, adaptively extracts and removes staff lines, identifies musical notes and clefs, and compiles standardized MIDI files.",
      myContribution: [
        "Designed preprocessing algorithms for Otsu thresholding, morphological noise removal, and skew correction.",
        "Implemented custom staff-line detection using horizontal run-length filtering and morphological reconstruction.",
        "Created pitch calculation geometry mapping pixel distances from detected staff lines into MIDI semitone numbers (0-127)."
      ],
      technologies: ["Python 3", "OpenCV (cv2)", "NumPy", "MIDIUtil", "Matplotlib"],
      architecture: [
        { label: "Preprocessing", detail: "Binarization, noise filtering, and deskewing via Radon transform" },
        { label: "Staff Extraction", detail: "Horizontal run-length filtering to isolate and eliminate staff lines" },
        { label: "Symbol Recognition", detail: "Connected component labeling and contour feature matching for noteheads" },
        { label: "MIDI Encoder", detail: "Pitch mapping algorithm calculating MIDI semitones & duration ticks" }
      ],
      keyFeatures: [
        "Automatic deskewing and adaptive contrast correction",
        "Staff line removal preserving intersected noteheads and stems",
        "Pitch and duration calculation from spatial geometry",
        "Direct export to playable .mid files playable in any DAW",
        "Visual debugging output with bounding box overlays"
      ],
      challenges: "Preserving solid noteheads when horizontal staff lines slice directly through their centers. Solved using adaptive morphological kernels and contour validation.",
      result: "Achieved over 90% note detection accuracy on standardized classical scores in clean scanning environments."
    }
  },
  {
    id: "campussphere",
    title: "CampusSphere Hub",
    subtitle: "Academic Collaboration & Student Resource Platform",
    category: "Full-Stack Web",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "REST APIs"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    description: "An academic resource and student project collaboration hub connecting university undergraduates to form interdisciplinary teams and exchange peer-reviewed course materials.",
    githubUrl: "https://github.com/thanukavishal/CampusSphere",
    liveUrl: "https://github.com/thanukavishal",
    caseStudy: {
      overview: "CampusSphere Hub connects university students across faculties to collaborate on multidisciplinary engineering projects, share past exams, and discover research papers.",
      theProblem: "Students are frequently isolated within their own departments, making it hard to form cross-functional teams for hackathons or research ventures.",
      theSolution: "A centralized web platform with skill-tag matching, project application boards, and departmental resource archives.",
      myContribution: [
        "Engineered the frontend application with responsive cards, live search, and dynamic category filters.",
        "Created modular backend endpoints for project listings and team applications."
      ],
      technologies: ["React", "JavaScript", "Tailwind CSS", "Express.js", "Node.js"],
      architecture: [
        { label: "Client", detail: "Component-driven React UI with responsive mobile navigation" },
        { label: "Services", detail: "RESTful endpoints managing project postings and student applications" },
        { label: "Storage", detail: "Document-based datastore with full-text search indexing" }
      ],
      keyFeatures: [
        "Skill-based collaborator matching",
        "Project posting & member application workflow",
        "Departmental resource repository",
        "Clean, distraction-free interface"
      ],
      challenges: "Handling multi-parameter filter queries efficiently without performance lag.",
      result: "Delivered instantaneous client-side filtering and intuitive team collaboration discovery."
    }
  }
];

// Sample project template for the dedicated "All Projects" page
export const sampleProjectsArchive = [
  ...featuredProjects,
  {
    id: "sample-project-template",
    title: "Sample Project Showcase",
    subtitle: "Modular Architecture & UI Template",
    category: "Full-Stack / Template",
    tags: ["React", "Tailwind", "REST API", "Architecture"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    description: "Ready-to-populate project template displaying architecture specifications, live preview links, and source code hooks.",
    githubUrl: "https://github.com/thanukavishal",
    liveUrl: "https://github.com/thanukavishal",
    caseStudy: {
      overview: "This is a structural template demonstrating how additional academic, open-source, or commercial projects can be showcased with full case studies.",
      theProblem: "Clearly communicating personal contributions and architectural decisions on technical software projects.",
      theSolution: "Structured case study presentation highlighting problem statements, system architectures, and measurable results.",
      myContribution: ["Architecture design", "Full-stack implementation", "Automated test suites"],
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      architecture: [
        { label: "Client", detail: "Responsive UI" },
        { label: "Server", detail: "Microservice API" }
      ],
      keyFeatures: ["Modular design", "Comprehensive case study", "Extensible schema"],
      challenges: "Structuring complex information into clear, recruiter-friendly sections.",
      result: "Ready for your upcoming projects and codebases."
    }
  }
];

export const marqueeItems = [
  "Full-Stack Development",
  "AI & Computer Vision",
  "MERN Stack",
  "React & Node.js",
  "Python & OpenCV",
  "UI/UX Design Systems",
  "REST APIs",
  "Data Structures & Algorithms",
  "University of Peradeniya"
];

export const testimonials = [
  {
    quote: "Thanuka brings exceptional clarity and dedication to every software engineering endeavor. His ability to bridge theoretical computer science concepts with clean, functional code is truly commendable.",
    author: "Academic Faculty & Project Mentor",
    role: "Department of Computer Science",
    institution: "University of Peradeniya",
    rating: 5
  },
  {
    quote: "Working alongside Thanuka on the executive board has been a fantastic experience. His organizational leadership and eye for design consistently elevate our association's initiatives.",
    author: "Executive Committee Member",
    role: "Leadership Board",
    institution: "Leo Club of UoP",
    rating: 5
  },
  {
    quote: "Thanuka transformed our publication media with striking typographic hierarchy and modern visual branding. He delivers under tight deadlines with absolute reliability.",
    author: "Editorial Lead",
    role: "Publications Committee",
    institution: "Vibhava Literary Association",
    rating: 5
  }
];

export const blogPosts = [
  {
    id: "omr-deep-dive",
    title: "Behind the Scenes of Optical Music Recognition with OpenCV",
    category: "Computer Vision",
    date: "14 Feb, 2026",
    author: "Thanuka Vishal",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=700&q=80",
    readTime: "5 min read",
    snippet: "How morphology, staff line removal, and spatial pitch-mapping translate scanned sheet music scores into playable MIDI files."
  },
  {
    id: "mern-tuition-system",
    title: "Architecting LuminaLearn: Tuition Management with the MERN Stack",
    category: "Full-Stack Dev",
    date: "02 Jan, 2026",
    author: "Thanuka Vishal",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=700&q=80",
    readTime: "6 min read",
    snippet: "Designing atomic MongoDB update operations and JWT role-based security to handle high-throughput student check-ins."
  },
  {
    id: "design-systems-devs",
    title: "Bridging Engineering and UI/UX: Design Systems for Developers",
    category: "Design Systems",
    date: "18 Nov, 2025",
    author: "Thanuka Vishal",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=700&q=80",
    readTime: "4 min read",
    snippet: "Why software engineers benefit from mastering visual balance, typographic scales, and Figma prototyping workflows."
  }
];
