export const personalInfo = {
  name: "Thanuka Vishal",
  role: "Computer Science Undergraduate",
  taglines: [
    "Full-Stack Developer",
    "AI/ML Enthusiast",
    "Designer"
  ],
  bio: "I build practical software solutions that combine engineering rigor and creative problem-solving. Currently pursuing BSc (Hons.) in Computer Science at the University of Peradeniya.",
  university: "University of Peradeniya",
  degree: "BSc (Hons.) Computer Science",
  years: "2023 — Present",
  location: "Kandy, Sri Lanka",
  email: "thanukavishal@gmail.com",
  github: "https://github.com/thanukavishal",
  linkedin: "https://linkedin.com/in/thanuka-vishal",
  resumeUrl: "#resume", // Can be replaced with actual PDF file path or link
};

export const currently = [
  {
    icon: "GraduationCap",
    title: "Education",
    text: "Completing BSc (Hons.) in Computer Science at University of Peradeniya",
    badge: "Undergraduate",
    color: "blue"
  },
  {
    icon: "Code2",
    title: "Development",
    text: "Architecting scalable full-stack web applications & REST APIs",
    badge: "MERN Stack",
    color: "cyan"
  },
  {
    icon: "Sparkles",
    title: "Research & AI",
    text: "Exploring Computer Vision (OMR) & Applied Machine Learning",
    badge: "OpenCV / Python",
    color: "purple"
  },
  {
    icon: "Rocket",
    title: "Opportunities",
    text: "Actively seeking Software Engineering & Full-Stack Internships",
    badge: "Available Now",
    color: "emerald"
  }
];

export const aboutCards = [
  {
    title: "Education",
    subtitle: "BSc (Hons.) Computer Science",
    description: "University of Peradeniya (2023 — Present). Rigorous foundation in algorithms, systems, and software engineering.",
    icon: "GraduationCap"
  },
  {
    title: "Focus",
    subtitle: "Full-Stack • AI/ML • CV",
    description: "Hands-on engineering across modern web technologies, OpenCV image pipelines, and data-driven systems.",
    icon: "Terminal"
  },
  {
    title: "Creative",
    subtitle: "Graphic Design • UI/UX",
    description: "Creating clean, human-centered digital experiences and brand assets using Figma and Adobe Creative Suite.",
    icon: "Palette"
  },
  {
    title: "Approach",
    subtitle: "Analytical • Creative • Team-oriented",
    description: "Transforming complex requirements into maintainable, elegant code with clear communication and user focus.",
    icon: "Compass"
  }
];

export const projects = [
  {
    id: "luminalearn",
    title: "LuminaLearn",
    tagline: "Smart Tuition & Institute Management System",
    category: "Full-Stack",
    featured: true,
    tags: ["MERN", "MongoDB", "Express", "React", "Node.js", "JWT", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1000&q=80",
    shortDescription: "A production-oriented LMS built for physical tuition institutes with student tracking, QR-based attendance, and automated payment receipts.",
    githubUrl: "https://github.com/thanukavishal/LuminaLearn",
    liveUrl: "https://luminalearn-demo.vercel.app",
    caseStudy: {
      overview: "LuminaLearn is a centralized management system designed to digitize administrative workflows for private tutoring organizations and institutes. It replaces error-prone paper logs with real-time dashboards for administrators, teachers, and enrolled students.",
      theProblem: "Physical tuition institutes face severe operational drag: manual attendance sheets cause class start delays, cash fee tracking leads to accounting discrepancies, and notifying parents about sudden schedule adjustments is chaotic.",
      theSolution: "A unified full-stack web platform providing rapid barcode/QR student check-in, real-time monthly payment verification with digital receipt generation, batch scheduling, and student performance metrics.",
      myContribution: [
        "Architected the complete RESTful backend API using Node.js and Express with modular controllers and middleware.",
        "Designed MongoDB schemas with Mongoose for normalized student profiles, course enrollments, and payment ledgers.",
        "Implemented JWT authentication with role-based access control (Admin, Instructor, Student).",
        "Built responsive, high-performance dashboard UI with React and Tailwind CSS featuring dynamic data filters and export tools."
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS", "Axios", "Chart.js"],
      architecture: [
        { label: "Frontend", detail: "React SPA with component modularity & responsive Tailwind styling" },
        { label: "API Gateway", detail: "Express REST API with JWT verification & input sanitization" },
        { label: "Database Layer", detail: "MongoDB Atlas with indexing on student IDs & payment states" },
        { label: "Notification", detail: "Integrated email & webhook dispatchers for fee status updates" }
      ],
      keyFeatures: [
        "Role-Based Authentication & Session Management",
        "Automated Student Attendance via ID / QR code scanning",
        "Fee Tracking & Monthly Payment Status Ledger with receipts",
        "Class Schedule & Batch Announcement Broadcasting",
        "Analytics Dashboard tracking student retention and revenue"
      ],
      challenges: "Handling concurrent attendance check-ins during peak class entry without database write bottlenecks. Solved by implementing atomic update operators in MongoDB and lightweight payload processing.",
      result: "Demonstrated 80% reduction in attendance logging time during simulated testing and provided an end-to-end audit trail for institute tuition revenues."
    }
  },
  {
    id: "omr-to-midi",
    title: "OMR → Sheet Music to MIDI",
    tagline: "Optical Music Recognition & Audio Synthesis Pipeline",
    category: "AI / Computer Vision",
    featured: true,
    tags: ["Python", "OpenCV", "NumPy", "Computer Vision", "MIDI Synthesis", "Music Theory"],
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    shortDescription: "A computer vision pipeline that extracts musical symbols from scanned sheet music images and converts them into playable MIDI audio files.",
    githubUrl: "https://github.com/thanukavishal/Sheet-Music-to-MIDI",
    liveUrl: "https://github.com/thanukavishal/Sheet-Music-to-MIDI",
    caseStudy: {
      overview: "Sheet Music to MIDI is an Optical Music Recognition (OMR) system created to bridge the gap between static printed sheet music and digital audio synthesis. It takes high-resolution scans of monophonic or polyphonic sheet music and interprets musical notes, duration, and clef notations.",
      theProblem: "Transcribing paper sheet music into digital digital audio workstations (DAWs) or synthesizers is tedious and requires manual note-by-note entry. Existing commercial OMR software is expensive and rarely transparent in its pitch-mapping pipeline.",
      theSolution: "A custom Python-based computer vision pipeline that systematically preprocesses score imagery, removes continuous horizontal staff lines while preserving note geometries, detects note heads and pitch coordinates, and writes standardized MIDI files using MIDIUtil.",
      myContribution: [
        "Developed the image processing pipeline: grayscale conversion, Otsu thresholding, and morphological skew correction.",
        "Created an adaptive staff-line detection and removal algorithm utilizing horizontal morphological kernels.",
        "Built template matching and connected component analysis to classify treble clefs, quarter notes, and eighth notes.",
        "Engineered pitch-mapping equations translating vertical pixel coordinates relative to the staff lines into standard MIDI pitch values (0-127)."
      ],
      technologies: ["Python 3", "OpenCV (cv2)", "NumPy", "MIDIUtil", "Matplotlib", "Scikit-image"],
      architecture: [
        { label: "Preprocessing", detail: "Binarization, noise filtering, and deskewing via Radon transform" },
        { label: "Staff Line Extraction", detail: "Horizontal run-length filtering to isolate and eliminate staff lines" },
        { label: "Symbol Recognition", detail: "Connected component labeling and contour feature matching for noteheads" },
        { label: "MIDI Encoder", detail: "Pitch mapping algorithm calculating MIDI semitones & duration ticks" }
      ],
      keyFeatures: [
        "Automatic deskewing and adaptive lighting compensation",
        "Staff line removal preserving overlapped noteheads and stems",
        "Pitch identification based on staff line relative position",
        "Direct export to playable .mid files playable in any media player or DAW",
        "Visual debugging output highlighting detected notes with bounding boxes"
      ],
      challenges: "Preserving notehead integrity when staff lines pass right through the center of solid notes. Addressed by analyzing vertical pixel thickness thresholds and morphological reconstruction.",
      result: "Successfully transcribed standard monophonic classical sheet scores with over 90% note detection accuracy under clean scanning conditions."
    }
  },
  {
    id: "campussphere",
    title: "CampusSphere Hub",
    tagline: "Academic Collaboration & Resource Sharing Platform",
    category: "Full-Stack",
    featured: true,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "REST APIs"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    shortDescription: "A university-oriented resource sharing and project matching platform for students to find collaborators, notes, and past exams.",
    githubUrl: "https://github.com/thanukavishal/CampusSphere",
    liveUrl: "https://github.com/thanukavishal",
    caseStudy: {
      overview: "CampusSphere Hub connects university students across faculties to collaborate on interdisciplinary engineering projects, discover research papers, and access peer-reviewed lecture notes.",
      theProblem: "Students often work in silos within their specific departments, missing opportunities to build multidisciplinary teams (e.g. CS students teaming up with designers or domain specialists).",
      theSolution: "A centralized portal with skill-tag searching, direct project applications, and curated faculty-wise resource repositories.",
      myContribution: [
        "Engineered the full frontend interface with responsive card layouts, search bars, and instant tag filtering in React.",
        "Built modular backend endpoints for project listings, tag taxonomies, and user portfolio showcases.",
        "Implemented local caching for instant search feedback across hundreds of student project listings."
      ],
      technologies: ["React", "JavaScript", "Tailwind CSS", "Express.js", "Node.js"],
      architecture: [
        { label: "Client", detail: "Component-driven React UI with responsive mobile navigation" },
        { label: "Services", detail: "RESTful endpoints managing project postings and student applications" },
        { label: "Storage", detail: "Document-based datastore with full-text search indexing" }
      ],
      keyFeatures: [
        "Skill-based collaborator search engine",
        "Direct project creation and member application workflows",
        "Categorized departmental course document repositories",
        "Integrated dark-mode interface designed for high readability"
      ],
      challenges: "Designing an intuitive UI for complex project filtering with multiple attributes (year, tech stack, commitment level).",
      result: "Streamlined student project discovery with instantaneous filtering and clean UI ergonomics."
    }
  },
  {
    id: "design-system",
    title: "Creative Identity & Design Systems",
    tagline: "Visual Communication & Brand Assets",
    category: "Design",
    featured: true,
    tags: ["Figma", "UI/UX", "Adobe Photoshop", "Visual Design", "Branding"],
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80",
    shortDescription: "Curated collection of digital brand identities, social campaign media, and UI design systems crafted for student associations and organizations.",
    githubUrl: "https://github.com/thanukavishal",
    liveUrl: "https://figma.com",
    caseStudy: {
      overview: "A portfolio of visual design work spanning brand guidelines, publication layouts, event posters, and web UI prototypes crafted for student associations including Vibhava Literary Association and the Leo Club.",
      theProblem: "Student societies frequently struggle with inconsistent visual identity, poor typographical hierarchy, and unengaging media that fails to connect with audiences.",
      theSolution: "Developed unified design tokens, typography scales, vector graphic assets, and social media component kits in Figma and Photoshop.",
      myContribution: [
        "Designed comprehensive promotional material for major university literary and charity events.",
        "Created digital illustrations and layouts adhering strictly to color harmony and typographic rhythm.",
        "Conducted design reviews ensuring accessibility and high aesthetic standard across print and social formats."
      ],
      technologies: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Typography & Grid Systems"],
      architecture: [
        { label: "Design Tokens", detail: "Standardized color palettes, typography scales, and spacing systems" },
        { label: "Components", detail: "Reusable social media templates, posters, and web mockups" }
      ],
      keyFeatures: [
        "Cohesive event identity kits",
        "Accessible typography and contrast-checked color palettes",
        "High-resolution vector assets and print-ready formats"
      ],
      challenges: "Balancing traditional literary themes with modern minimalist visual design conventions.",
      result: "Increased event engagement across university social channels and established reusable design guidelines for incoming committee members."
    }
  }
];

export const skillsData = {
  programming: [
    { name: "Java", level: "Core" },
    { name: "Python", level: "Core" },
    { name: "JavaScript", level: "ES6+" },
    { name: "C", level: "Systems" },
    { name: "C++", level: "OOP & DSA" },
    { name: "SQL", level: "Relational" }
  ],
  webDev: [
    { name: "React", level: "Frontend" },
    { name: "Node.js", level: "Runtime" },
    { name: "Express", level: "Backend" },
    { name: "REST APIs", level: "Architecture" },
    { name: "HTML5", level: "Semantic" },
    { name: "CSS3 / Tailwind", level: "Styling" }
  ],
  databases: [
    { name: "MongoDB", level: "NoSQL" },
    { name: "MySQL", level: "RDBMS" }
  ],
  aiVision: [
    { name: "OpenCV", level: "Vision Pipeline" },
    { name: "NumPy", level: "Numerical" },
    { name: "Computer Vision", level: "OMR & Filters" },
    { name: "AI / ML Concepts", level: "Foundations" }
  ],
  toolsDesign: [
    { name: "Git", level: "Version Control" },
    { name: "GitHub", level: "Collaboration" },
    { name: "VS Code", level: "Primary IDE" },
    { name: "IntelliJ IDEA", level: "Java IDE" },
    { name: "Figma", level: "UI/UX Prototyping" },
    { name: "Adobe Photoshop", level: "Graphic Design" }
  ]
};

export const experiences = [
  {
    role: "Vice President",
    organization: "Leo Club — University of Peradeniya",
    period: "2024 — Present",
    type: "Leadership",
    highlights: [
      "Oversee community service initiatives and coordinate leadership development programs across faculty members.",
      "Lead cross-functional teams organizing campus-wide social impact projects and charity drives.",
      "Liaise with university administration and international Leo District officers for project governance."
    ]
  },
  {
    role: "Lead Designer",
    organization: "Vibhava Literary Association",
    period: "2023 — Present",
    type: "Creative & Design",
    highlights: [
      "Direct the visual identity and publication layouts for university literary publications and cultural events.",
      "Create high-impact promotional digital graphics, banners, and print collateral reaching hundreds of students.",
      "Collaborate with the editorial committee to ensure cohesive aesthetic standards across all public media."
    ]
  },
  {
    role: "Volunteer Designer",
    organization: "Road to Rights",
    period: "2023 — 2024",
    type: "Advocacy & Media",
    highlights: [
      "Designed visual awareness campaigns advocating human rights and youth civic empowerment.",
      "Produced infographic assets, social media campaigns, and digital flyers for national advocacy programs.",
      "Worked in rapid turnaround cycles with international youth development coordinators."
    ]
  },
  {
    role: "Academic Software & AI Projects",
    organization: "University of Peradeniya",
    period: "2023 — Present",
    type: "Engineering",
    highlights: [
      "Engineered comprehensive software engineering course projects including full-stack systems and algorithmic solutions.",
      "Applied computer vision techniques to solve real-world problems in Optical Music Recognition.",
      "Collaborated in agile team sprints adhering to version control and code review standards."
    ]
  }
];

export const educationData = [
  {
    institution: "University of Peradeniya",
    degree: "BSc (Hons.) in Computer Science",
    period: "2023 — Present",
    status: "Currently Enrolled",
    description: "Rigorous curriculum emphasizing software design, computing theory, algorithms, and practical software engineering.",
    coursework: [
      "Data Structures & Algorithms",
      "Software Engineering",
      "Database Management Systems",
      "Object-Oriented Programming (OOP)",
      "Computer Networks",
      "Artificial Intelligence & Machine Learning",
      "Operating Systems",
      "Computer Architecture"
    ]
  },
  {
    institution: "Kingswood College Kandy",
    degree: "G.C.E. Advanced Level (A/L)",
    period: "Completed 2021",
    status: "Physical Science Stream",
    description: "Completed secondary education in the Physical Science stream with focus on Combined Mathematics, Physics, and Chemistry.",
    coursework: ["Combined Mathematics", "Physics", "Chemistry"]
  }
];
