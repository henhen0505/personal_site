// Single source of truth for everything on the site that isn't a project page.
//
// Rule for this file: nothing goes in that isn't on the resume or the transcript.
// If a claim can't be checked, it doesn't ship.

export const site = {
  name: 'Henry Yu',
  tagline: 'I build and test backend systems for financial data and LLM pipelines.',
  location: 'New York, NY',
  email: 'henryyu0505@gmail.com',
  linkedin: 'https://www.linkedin.com/in/henryyu0505/',
  github: 'https://github.com/henhen0505',
  resume: '/resume.pdf',
};

export const education = {
  school: 'Stony Brook University',
  location: 'Stony Brook, NY',
  graduation: 'May 2027',
  degrees: [
    'B.S. Computer Science, focus in Algorithms and Systems',
    'B.S. Applied Mathematics and Statistics, concentration in Probability and Optimization',
  ],
  honors: "Dean's List, Fall 2023 and Fall 2025",
  coursework: [
    'Foundations of Computer Science (Honors)',
    'Computer Science A (Honors)',
    'Data Structures (Honors)',
    'Analysis of Algorithms (Honors)',
    'Systems Fundamentals I',
    'Systems Fundamentals II',
    'Computer Networks',
    'Theory of Computation (Honors)',
    'Software Development',
    'Technical Communications',
    'Legal Issues in Computing',
    'Applied Linear Algebra',
    'Applied Calculus III',
    'Finite Mathematical Structures',
    'Survey of Probability and Statistics',
    'Probability Theory',
    'Mathematical Statistics',
    'Data Analysis',
    'Data Mining',
    'Introduction to Data Science',
    'Machine Learning',
    'Quantitative Finance',
    'Operations Research I',
    'Applied Algebra',
    'Undergraduate Teaching Practicum',
  ],
  // The column is hidden while this is empty.
  inProgressTerm: 'Spring 2027',
  inProgress: [
    'Computer Security Fundamentals',
    'Offensive Security',
    'Storage Systems',
    'Software Engineering',
  ],
};

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  upcoming?: boolean;
  bullets: string[];
}

export const experience: Role[] = [
  {
    company: 'ReWild Long Island',
    title: 'Software Engineer, Dev Team',
    period: 'August 2026 – Present',
    location: 'Long Island, NY',
    bullets: [
      "Shipped bilingual event search on ReWild's public Landcare Hub (FastAPI, PostgreSQL, React).",
      'Integrated the Google Routes API behind a cache-first PostgreSQL layer with a self-hosted OSRM fallback, pacing calls to stay within the free tier.',
      "Owned the Volunteer Platform's test harness: one-command pytest checks plus Playwright checks that sign in to the live site through Auth0 without writing to it.",
    ],
  },
  {
    company: 'Stony Brook University',
    title: 'Undergraduate Teaching Assistant, CSE 260',
    period: 'August 2026 – Present',
    location: 'Stony Brook, NY',
    bullets: [
      'Lead weekly Java labs and office hours for ~80 students in Honors Data Structures, live-coding trees, hashing and graph algorithms.',
    ],
  },
  {
    company: 'Stony Brook University',
    title: 'Research Assistant, Constraint Systems (Prof. Y. Annie Liu)',
    period: 'Fall 2025 – Spring 2026',
    location: 'Stony Brook, NY',
    bullets: [
      "Modeled the university's graduation rules for majors and courses as a constraint solver in DistAlgo, XSB Prolog and OR-Tools.",
    ],
  },
  {
    company: 'BetterTherapy',
    title: 'Software Engineering Intern',
    period: 'May – August 2025',
    location: 'New York, NY',
    bullets: [
      'Designed a SQLAlchemy data layer over SQLite for an automated LLM evaluation pipeline: schema with a reusable timestamp mixin, cascading request/response relationships and a session decorator.',
      'Wrote atomic upserts (ON CONFLICT DO UPDATE) for a node blacklist, incrementing violation counts on the SQL side so concurrent writes stay correct.',
      'Avoided N+1 round trips with selectinload eager loading, added bulk inserts and polled the OpenAI Batch API on 24-hour windows.',
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Go', 'SQL', 'R', 'Java', 'C', 'C++', 'Bash', 'HTML/CSS'],
  },
  {
    group: 'Web',
    items: ['React', 'Node.js', 'Express', 'Django', 'FastAPI', 'Astro', 'REST APIs', 'JWT auth'],
  },
  {
    group: 'Data & storage',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'SQLAlchemy', 'Sequelize', 'Mongoose'],
  },
  {
    group: 'Libraries',
    items: ['pandas', 'NumPy', 'SciPy', 'statsmodels', 'matplotlib', 'Pydantic', 'PyTorch/TensorFlow'],
  },
  {
    group: 'AI & LLM',
    items: ['Anthropic Claude API', 'OpenAI Batch API', 'RAG', 'Schema-validated model output'],
  },
  {
    group: 'Testing & tooling',
    items: ['pytest', 'Vitest', 'Playwright', 'GoogleTest', 'Git', 'GitHub Actions', 'Linux', 'eBPF', 'Docker', 'Kubernetes', 'AWS (CDK)', 'Google Cloud', 'Vercel', 'CI/CD', 'LaTeX'],
  },
  {
    group: 'Concepts',
    items: [
      'Data structures & algorithms',
      'System design',
      'API design',
      'Full-stack web development',
      'Event-driven architecture',
      'Concurrency',
      'Probability & statistics',
      'Regression modeling',
      'Options pricing (Black-Scholes, SSVI)',
      'Monte Carlo simulation',
    ],
  },
];
