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
  availability: 'Open to Software Engineering & Fullstack Developer Roles',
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
    liveUrl: 'prime-haven-vert.vercel.app', // Add your live deployment URL when ready
    isPlaceholder: false,
  },
  // Placeholder Project 02 — Replace with your own project details anytime

  {
    id: 'tejas-biryani-zone',
    number: '02',
    eyebrow: 'FULL-STACK WEB APP',
    category: 'Full Stack', // or 'Frontend' depending on your filter categories
    title: 'Tejas Biryani Zone',
    description:
      'Responsive restaurant web application featuring an interactive menu, smooth cart management, and a streamlined online ordering experience.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'postgres db'], // update with your actual stack
    image: 'c:\Users\Prajwal A R\OneDrive\Pictures\Screenshots\projectstejasbiryanizone.png', // update with your image path
    architectureLabel: 'Menu Browse → Cart & Order → Confirmation',
    highlights: [
      'Dynamic menu browsing with category filtering and item customization',
      'Persistent cart state with real-time pricing and quantity updates',
      'Mobile-first responsive UI built for fast browsing and ordering',
    ],
    githubUrl: 'https://github.com/prajwalAR7/tejas-biryani-zone', // update with the specific repo URL
    liveUrl: 'https://tejasbiryani.vercel.app/', // add your deployed link here
    isPlaceholder: false,
  },
  // Placeholder Project 03 — Replace with your own project details anytime

  {
    id: 'personal-portfolio',
    number: '03',
    eyebrow: 'FRONTEND & UI ENGINEERING',
    category: 'Frontend', // or 'Full Stack' depending on your filter categories
    title: 'Personal Developer Portfolio',
    description:
      'Interactive developer portfolio built with Vite and deployed on Vercel, featuring custom cursor animations, kinetic text effects, paginated project showcases, and an embedded internship resume.',
    techStack: ['React', 'Vite', 'JavaScript', 'CSS3', 'Vercel'],
    image: '/projects/portfolio.png', // update with your actual screenshot path
    architectureLabel: 'Component Layout → Animations → Vercel Edge',
    highlights: [
      'Custom interactive cursor and smooth text animations for engaging UX',
      'Paginated project showcase with structured architecture summaries',
      'Embedded internship resume viewer with fast, edge-cached Vercel hosting',
    ],
    githubUrl: 'https://github.com/prajwalAR7', // update with the specific repo URL
    liveUrl: 'https://prajwalar.vercel.app',
    isPlaceholder: false,
  },
];

export const educationData = [
  {
    id: 'btech',
    year: '[2024] - Present',
    title: 'B.Tech [Computer science & information technology]',
    school: 'KL University, Vaddeswaram',
    bullets: [
      'CGPA [8.0]',
      'Computer science & information security',
      'SOA & microservices, DevSecOps',
    ],
  },
  {
    id: 'Pre-university',
    year: '[2022-2024]',
    title: '2nd Pre-univerisity (12th)',
    school: '[Deeksha Pre-university college banglore]',
    bullets: ['Marks [513-->85.5%]', '[PCMB]'],
  },
  {
    id: 'secondary',
    year: '[2021-2022]',
    title: 'Secondary (10th)',
    school: '[Sri Vishweswariah high school bellary]',
    bullets: ['Marks [573-->91.68%]', '[State board of karnataka]'],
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
