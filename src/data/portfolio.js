/**
 * Single-source-of-truth portfolio configuration for Smit Patel.
 */

export const PROFILE = {
  name: 'Smit Patel',
  initials: 'SP',
  role: 'Full-Stack Web Developer',
  location: 'Computer Engineering (2027) · Remote',
  availability: 'Open to Internships & Full-Stack Roles',
  headline: 'Building clean, responsive, and reliable full-stack web apps.',
  bio: 'Computer Engineering undergraduate (graduating 2027) and aspiring Full-Stack Web Developer focused on building intuitive user interfaces, secure backends, and practical real-world software.',
  email: 'patel172006@gmail.com',
  // Get a free key in 5 seconds at https://web3forms.com (enter patel172006@gmail.com, no signup needed)
  web3formsAccessKey: '',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Patel-smit13',
      handle: '@Patel-smit13',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/smit-d-patel-06b682389',
      handle: 'in/smit-d-patel-06b682389',
    },
  ],
  highlights: [
    { label: 'Graduation', value: '2027' },
    { label: 'Current CPI', value: '7.70' },
    { label: 'Internship', value: 'Oasis (Remote)' },
  ],
}

export const PROJECT_CATEGORIES = ['All', 'AI', 'Security', 'Full-Stack']

export const PROJECTS = [
  {
    id: 'ai-mock-interview',
    index: '01',
    title: 'AI Mock Interview',
    category: 'AI',
    year: '2026',
    tagline: 'AI-driven interview practice platform with role-based questions & feedback',
    description:
      'A full-stack web application that simulates realistic technical and HR interviews using AI, helping students and job seekers prepare with tailored questions and structured evaluations.',
    impact: 'Interactive interview simulation with real-time prompt & feedback flow',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'AI API', 'MongoDB'],
    highlights: [
      'Generates role- and skill-specific interview questions dynamically based on user input.',
      'Provides structured feedback on answers to help candidates improve clarity and technical depth.',
      'Clean, distraction-free dark interface designed for focused practice sessions.',
    ],
    repoUrl: 'https://github.com/Patel-smit13',
  },
  {
    id: 'password-manager',
    index: '02',
    title: 'Password Manager Website',
    category: 'Security',
    year: '2026',
    tagline: 'Encrypted web vault for storing credentials and generating strong passwords',
    description:
      'A security-focused web application built to safely store, organize, and retrieve website credentials alongside a customizable strong password generator.',
    impact: 'Centralized credential management with encryption-first design',
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Crypto'],
    highlights: [
      'Built an interactive password generator with configurable length and character sets.',
      'Implemented authenticated vault CRUD operations with encrypted credential storage.',
      'Added one-click copy and search filtering for quick everyday credential access.',
    ],
    repoUrl: 'https://github.com/Patel-smit13',
  },
  {
    id: 'splite-mate',
    index: '03',
    title: 'Splite Mate',
    category: 'Full-Stack',
    year: '2025',
    tagline: 'Smart shared expense tracker and group bill-splitting web app',
    description:
      'A collaborative expense management web application that simplifies tracking shared group expenses, calculating net balances, and settling up among friends and roommates.',
    impact: 'Automated balance calculation and clear settlement summaries',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'SQL / MongoDB'],
    highlights: [
      'Supports creating groups, logging shared expenses, and splitting amounts evenly or custom.',
      'Automatically computes who owes whom to minimize confusion in group trips and outings.',
      'Responsive mobile-friendly layout for quick expense entry on the go.',
    ],
    repoUrl: 'https://github.com/Patel-smit13',
  },
]

export const EXPERIENCE = [
  {
    period: 'Current · Remote',
    role: 'Web Development Intern',
    company: 'Oasis',
    location: 'Remote',
    summary:
      'Gaining hands-on industry experience building responsive web interfaces, implementing interactive frontend features, and applying full-stack development workflows.',
    achievements: [
      'Developing clean, mobile-responsive web pages and reusable UI components.',
      'Working with modern JavaScript, HTML/CSS, and version control workflows using Git & GitHub.',
      'Collaborating remotely to complete assigned web engineering tasks and milestones on schedule.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Git'],
  },
]

export const EDUCATION = [
  {
    period: '2023 — 2027',
    degree: 'Bachelor of Engineering (Computer Engineering)',
    institution: 'LDRP Institute of Technology and Research, Kadi University',
    status: 'Current Semester: 7th Semester',
    score: 'CPI: 7.70',
    highlights: [
      'Core coursework in Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, and Web Technologies.',
      'Applying academic foundations directly through full-stack web projects and remote internship experience.',
    ],
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    description: 'Core languages for web, backend, scripting, and problem solving.',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Python', 'Java', 'C / C++', 'SQL'],
  },
  {
    title: 'Frontend Development',
    description: 'Building fast, responsive, and accessible user interfaces.',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Redux / Context API', 'Responsive UI'],
  },
  {
    title: 'Backend & Databases',
    description: 'Server-side logic, APIs, authentication, and data modeling.',
    items: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'MySQL', 'REST APIs', 'JWT Auth'],
  },
  {
    title: 'Tools & DevOps Basics',
    description: 'Version control, API testing, and modern build tooling.',
    items: ['Git', 'GitHub', 'Vite', 'Postman', 'Docker', 'VS Code', 'Linux CLI'],
  },
]
