export interface ExpertiseCard {
  num: string;
  title: string;
  description: string;
  tilt: number;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProjectItem {
  category: string;
  title: string;
  description: string;
  tags: string[];
  linkLabel: string;
  linkUrl: string;
}

export interface SystemLogItem {
  title: string;
  subtitle: string;
  badge: string;
  url?: string;
}

export interface CredentialItem {
  id: string;
  category: string;
  title: string;
  issuer: string;
}

export const PROFILE = {
  brandShort: 'Mabusubhani',
  brandFooter: 'mabusubhani',
  fullName: 'D Mabusubhani',
  roleLine1: "Hi, I'm a",
  roleLine2: 'Full Stack & AI Developer',
  heroSubtitle:
    'I build fast, intelligent and scalable web applications using Next.js, React, Python, and Generative AI.',
  location: 'Bengaluru, Karnataka, India',
  email: '01.mabhusubhani@gmail.com',
  education: 'Manipal Institute of Technology, Bengaluru — MAHE',
  degree: 'B.Tech in Computer Science & Engineering (Expected 2029)',
  links: {
    linkedin: 'https://www.linkedin.com/in/d-mabusubhani-25a815371',
    github: 'https://github.com/Mabusubhani07',
    axiomMap: 'https://axiommap.vercel.app/',
    maabStudio: 'https://maabtechstudio.vercel.app/',
    portfolio: 'https://mabuportfolio-brown.vercel.app/',
  },
  aboutBio:
    'Hi, my name is D Mabusubhani, a Computer Science & Engineering undergraduate at MIT Bengaluru (MAHE) based in Bengaluru, India — dedicated to crafting clean, scalable full-stack software and AI-powered applications.',
  aboutSubline:
    'Selected as a Google Student Ambassador 2026 (GID: 14632) and Founder of Maab Tech Studio, blending competitive DSA foundations in Java, Python & C with modern Generative AI engineering.',
};

export const EXPERTISE_CARDS: ExpertiseCard[] = [
  {
    num: '01',
    title: 'Frontend Development',
    description:
      'Crafting responsive, modern user interfaces with React.js, Next.js, TypeScript, and Tailwind CSS built for clarity, motion, and speed.',
    tilt: 3.5,
  },
  {
    num: '02',
    title: 'Backend & Databases',
    description:
      'Engineering structured APIs, NextAuth.js authentication flows, and scalable data layers powered by Node.js, PostgreSQL, Neon, and Prisma ORM.',
    tilt: -5.5,
  },
  {
    num: '03',
    title: 'AI & Machine Learning',
    description:
      'Developing intelligent applications integrating Generative AI, Retrieval-Augmented Generation (RAG), Google Gemini, and Groq API pipelines.',
    tilt: 4,
  },
  {
    num: '04',
    title: 'DSA & Product Leadership',
    description:
      'Solving algorithmic challenges in Java, Python, and C while leading Maab Tech Studio, MIT Bengaluru tech initiatives, and community teams.',
    tilt: -4.5,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend & Web Development',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
    ],
  },
  {
    title: 'Backend & Databases',
    items: [
      'Node.js',
      'PostgreSQL',
      'Neon',
      'Prisma ORM',
      'NextAuth.js',
    ],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'RAG',
      'Google Gemini',
      'Groq API',
    ],
  },
  {
    title: 'Languages, Core CS & Tools',
    items: [
      'Java (DSA)',
      'Python',
      'C',
      'Data Structures & Algorithms',
      'Git',
      'GitHub',
      'Google AI Studio',
      'Canva',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    category: 'AI • FULL STACK • VERCEL',
    title: 'AXIOM MAP',
    description:
      'Developed and deployed an AI-powered software application hosted on Vercel, integrating modern web interfaces with generative AI workflows and structured data handling.',
    tags: ['Next.js', 'TypeScript', 'Generative AI', 'Vercel'],
    linkLabel: 'Live App',
    linkUrl: 'https://axiommap.vercel.app/',
  },
  {
    category: 'DATA PROVENANCE • ARCHITECTURE',
    title: 'B PRISM',
    description:
      'Designed a provenance-focused platform dedicated to tracking data lineage, integrity, and end-to-end traceability to verify information origin and maintain auditability.',
    tags: ['PostgreSQL', 'Prisma ORM', 'Node.js', 'Data Lineage'],
    linkLabel: 'Source Code',
    linkUrl: 'https://github.com/Mabusubhani07',
  },
  {
    category: 'DIGITAL STUDIO • UI/UX • AI',
    title: 'Maab Tech Studio',
    description:
      'Founded a digital-services initiative focused on web & app development, UI/UX systems, graphic design, branding, and custom AI workflow automation.',
    tags: ['React.js', 'Tailwind CSS', 'UI/UX', 'AI Automation'],
    linkLabel: 'Visit Studio',
    linkUrl: 'https://maabtechstudio.vercel.app/',
  },
];

export const SYSTEM_LOGS: SystemLogItem[] = [
  {
    title: 'Adobe University Hackathon 2026',
    subtitle: 'DSA Coding, Case Study & Speed-Writing',
    badge: 'Round 2 Qualifier',
    url: 'https://www.linkedin.com/in/d-mabusubhani-25a815371',
  },
  {
    title: 'Smart India Hackathon 2026',
    subtitle: 'National Competitive Technical Hackathon',
    badge: 'Participant',
    url: 'https://github.com/Mabusubhani07',
  },
  {
    title: 'PowerNext AI Hackathon',
    subtitle: 'Organized by CPRI, Govt. of Karnataka',
    badge: 'AI Track',
    url: 'https://github.com/Mabusubhani07',
  },
  {
    title: 'Google Student Ambassador',
    subtitle: 'Promoting Google Gemini & AI • GID: 14632',
    badge: '2026',
    url: 'https://www.linkedin.com/in/d-mabusubhani-25a815371',
  },
  {
    title: 'VP — Volunteer Core Team',
    subtitle: 'MAHE Volunteer Services Organisation (VSO)',
    badge: 'Leadership',
  },
  {
    title: 'Core Committee — Yuvkriti NGO',
    subtitle: 'Psychology Team • Community Coordination',
    badge: 'Committee',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: '01',
    category: 'DATA ANALYTICS',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google • Completed',
  },
  {
    id: '02',
    category: 'AI & ML',
    title: 'Artificial Intelligence & Machine Learning Course',
    issuer: 'Specialization • Pursuing',
  },
  {
    id: '03',
    category: 'AMBASSADOR',
    title: 'Google Student Ambassador 2026',
    issuer: 'Google • GID 14632',
  },
  {
    id: '04',
    category: 'HACKATHON',
    title: 'Adobe University Hackathon 2026 — Round 2 Qualifier',
    issuer: 'Adobe Inc.',
  },
  {
    id: '05',
    category: 'GOVT. AI',
    title: 'PowerNext AI Hackathon Participant',
    issuer: 'CPRI, Govt. of Karnataka',
  },
  {
    id: '06',
    category: 'NATIONAL',
    title: 'Smart India Hackathon 2026 Participant',
    issuer: 'SIH 2026',
  },
  {
    id: '07',
    category: 'EDUCATION',
    title: 'B.Tech Computer Science & Engineering',
    issuer: 'MIT Bengaluru — MAHE (2029)',
  },
  {
    id: '08',
    category: 'FOUNDER',
    title: 'Founder — Maab Tech Studio',
    issuer: '2026 — Present',
  },
  {
    id: '09',
    category: 'WRITING',
    title: 'Technical & General Writer',
    issuer: 'Medium',
  },
];
