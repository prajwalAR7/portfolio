// ============================================================================
// CENTRALIZED PORTFOLIO CONFIGURATION
// Edit your personal details, social links, projects, and skills right here.
// Place your transparent portrait at: public/portrait.png
// Place your resume PDF at:          public/resume.pdf
// ============================================================================

export const personalInfo = {
  monogram: 'PAR.',
  name: 'Prajwal AR',
  eyebrow: "Hello, I'm",
  role: 'Full-Stack & Microservices Developer',
  heroStackedRole: ['Creative', 'Full-Stack', 'Developer'],
  rotatingRoles: [
    'Full-Stack Developer',
    'Microservices Architect',
    'Cloud-Native Builder',
  ],
  tagline:
    'Engineering resilient distributed systems, hardened APIs, and editorial-grade full-stack experiences.',
  portraitPath: '/portrait.png',
  aboutPortraitPath: '/about-portrait.png',
  resumePath: '/resume.pdf',
  email: 'arprajwal2617@gmail.com', // Replace with your preferred email address
  location: 'India',
  availability: 'Open to Software Engineering & Backend Internships / Roles',
};

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/prajwalAR7',
    label: 'github.com/prajwalAR7',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/prajwal-ar-872328386', // Replace with your exact LinkedIn profile URL
    label: 'linkedin.com/in/prajwalar',
  },
  {
    name: 'Email',
    href: `mailto:${personalInfo.email}`,
    label: personalInfo.email,
  },
];

export const aboutData = {
  eyebrow: 'About',
  heading: 'Engineering With Curiosity & Precision',
  bio: 'B.Tech Computer Science student passionate about architecting resilient distributed systems, secure full-stack web apps, and clean user experiences.',
  extendedBio:
    'I enjoy working across the full systems spectrum—from designing fault-tolerant Spring Boot microservices and gateway routing to crafting minimal, responsive React interfaces with intentional typography and motion.',
  focusCards: [
    {
      label: 'Currently Building',
      title: 'Distributed Microservices',
      description:
        'Fault-tolerant service meshes, Spring Cloud API Gateways, and event-backed PostgreSQL workflows.',
      icon: 'Layers',
    },
    {
      label: 'Exploring',
      title: 'Cryptography & DevSecOps',
      description:
        'Zero-trust token lifecycles, container vulnerability scanning, and hardened CI/CD pipelines.',
      icon: 'ShieldCheck',
    },
  ],
};

export const projectsData = [
  {
    id: 'primehaven',
    number: '01',
    eyebrow: 'DISTRIBUTED SYSTEM',
    category: 'Full-Stack',
    title: 'PrimeHaven',
    description:
      'Distributed real estate microservices platform built with Spring Boot, API Gateway, PostgreSQL, Docker, and React.',
    techStack: ['Spring Boot', 'API Gateway', 'PostgreSQL', 'Docker', 'React'],
    image: '/projects/primehaven.png', // Optional: add screenshot to public/projects/primehaven.png
    architectureLabel: 'Gateway → Auth · Listings · Transactions',
    highlights: [
      'Centralized Spring Cloud API Gateway with JWT route validation',
      'Isolated domain databases in PostgreSQL with Docker Compose',
      'Responsive React storefront for property discovery & booking',
    ],
    githubUrl: 'https://github.com/prajwalAR7/PrimeHaven',
    liveUrl: '', // Add your live deployment URL when ready
    isPlaceholder: false,
  },
  // Placeholder Project 02 — Replace with your own project details anytime
  {
    id: 'devsecops-pipeline',
    number: '02',
    eyebrow: 'DEVSECOPS AUTOMATION',
    category: 'Backend',
    title: 'Cloud-Native DevSecOps Pipeline',
    description:
      'Automated container security scanning, policy-as-code checks, and zero-downtime Kubernetes deployment orchestration.',
    techStack: ['Docker', 'Kubernetes', 'GitHub Actions', 'Trivy', 'Terraform'],
    image: '/projects/devsecops.png',
    architectureLabel: 'Push → SAST & Container Scan → Rollout',
    highlights: [
      'Automated Trivy CVE gating & SBOM generation per commit',
      'Declarative Terraform infra provisioning with drift checks',
      'Progressive canary rollouts with health-probe rollbacks',
    ],
    githubUrl: 'https://github.com/prajwalAR7',
    liveUrl: '',
    isPlaceholder: true,
  },
  // Placeholder Project 03 — Replace with your own project details anytime
  {
    id: 'encrypted-messaging',
    number: '03',
    eyebrow: 'SECURITY & CRYPTOGRAPHY',
    category: 'Backend',
    title: 'Encrypted Messaging & Auth Service',
    description:
      'End-to-end encrypted real-time messaging microservice with JWT refresh rotation, Argon2id hashing, and Redis pub/sub.',
    techStack: ['Spring Security', 'WebSockets', 'Redis', 'JWT', 'PostgreSQL'],
    image: '/projects/messaging.png',
    architectureLabel: 'E2EE Handshake → Relay → Key Rotation',
    highlights: [
      'Short-lived access tokens with rotating refresh family tracking',
      'Low-latency STOMP/WebSocket message fan-out via Redis Pub/Sub',
      'Hardened Argon2id credential storage & replay protection',
    ],
    githubUrl: 'https://github.com/prajwalAR7',
    liveUrl: '',
    isPlaceholder: true,
  },
];

export const educationData = [
  {
    id: 'btech',
    year: '[START YEAR] - Present',
    title: 'B.Tech [DEGREE]',
    school: 'KL University, Vaddeswaram',
    bullets: [
      'CGPA [CGPA]',
      'Cryptography & information security',
      'SOA & microservices, DevSecOps',
    ],
  },
  {
    id: 'intermediate',
    year: '[YEARS]',
    title: 'Intermediate (12th)',
    school: '[COLLEGE]',
    bullets: ['[SCORE]', '[STREAM]'],
  },
  {
    id: 'secondary',
    year: '[YEARS]',
    title: 'Secondary (10th)',
    school: '[SCHOOL]',
    bullets: ['[SCORE]', '[BOARD]'],
  },
];

export const skillsData = [
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Backend',
    items: ['Java', 'Spring Boot', 'Maven', 'Eureka', 'API Gateway'],
  },
  {
    category: 'DevOps',
    items: ['Docker', 'Git & GitHub', 'Kubernetes', 'Vercel'],
  },
  {
    category: 'Security',
    items: ['OWASP Top 10', 'SonarQube', 'OWASP ZAP', 'Trivy', 'Cryptography'],
  },
];
