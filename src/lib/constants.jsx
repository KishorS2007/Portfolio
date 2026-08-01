// ─── Site Data — Single Source of Truth ──────────────────────────
import GraduationCapIcon from '../components/icons/GraduationCapIcon';
import BooksIcon from '../components/icons/BooksIcon';
import SchoolIcon from '../components/icons/SchoolIcon';
import ZapIcon from '../components/icons/ZapIcon';
import TrophyIcon from '../components/icons/TrophyIcon';
import MedalIcon from '../components/icons/MedalIcon';
import LaptopIcon from '../components/icons/LaptopIcon';
import RobotIcon from '../components/icons/RobotIcon';
import GearIcon from '../components/icons/GearIcon';
import GlobeIcon from '../components/icons/GlobeIcon';
import FlameIcon from '../components/icons/FlameIcon';
import RocketIcon from '../components/icons/RocketIcon';
import CodeIcon from '../components/icons/CodeIcon';
import MonitorIcon from '../components/icons/MonitorIcon';
import DatabaseIcon from '../components/icons/DatabaseIcon';

export const PERSONAL = {
  name: 'Kishor S',
  title: 'Backend Engineer',
  roles: [
    'Backend Engineer',
    'Competitive Programmer',
    'AI & DS Undergraduate',
    'Java SE 17 Developer',
    'Spring Boot Developer',
  ],
  tagline: 'Building scalable systems, one algorithm at a time.',
  bio: `B.Tech student in Artificial Intelligence and Data Science at Bannari Amman Institute of Technology with strong skills in Java, Python, Data Structures, and Algorithms. Solved 600+ coding problems and actively developing expertise in Web Development using Spring Boot, SQL, and REST APIs. Passionate about building efficient, scalable applications and continuously improving software engineering and problem-solving abilities.`,
  email: 'kishorsureshmaha@gmail.com',
  phone: '9952352883',
  linkedin: 'https://www.linkedin.com/in/kishor-in/',
  github: 'https://github.com/KishorS2007',
  leetcode: 'https://leetcode.com/u/kishor-s/',
  location: 'Sathyamangalam, Tamil Nadu, India',
};

export const EDUCATION = [
  {
    id: 1,
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'Bannari Amman Institute of Technology',
    location: 'Sathyamangalam',
    period: '2024 – 2028',
    score: 'CGPA: 8.36 (Current)',
    scoreValue: 8.36,
    maxScore: 10,
    icon: <GraduationCapIcon />,
    color: '#3b82f6',
    highlights: ['AI & ML Specialization', 'Data Structures & Algorithms', 'Java Development'],
  },
  {
    id: 2,
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Model School Veerapandi',
    location: 'Salem',
    period: '2022 – 2024',
    score: 'Percentage: 89%',
    scoreValue: 89,
    maxScore: 100,
    icon: <BooksIcon />,
    color: '#8b5cf6',
    highlights: ['State Syllabus', 'Science Stream'],
  },
  {
    id: 3,
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Model School Veerapandi',
    location: 'Salem',
    period: '2021 – 2022',
    score: 'Percentage: 81%',
    scoreValue: 81,
    maxScore: 100,
    icon: <SchoolIcon />,
    color: '#06b6d4',
    highlights: ['State Syllabus', 'Top Student'],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 1,
    label: 'LeetCode Problems',
    value: 600,
    suffix: '+',
    description: 'Solved in Java & C++',
    icon: <ZapIcon />,
    color: '#fbbf24',
    bgGradient: 'from-yellow-500/10 to-orange-500/5',
    borderColor: 'rgba(251,191,36,0.3)',
  },
  {
    id: 2,
    label: 'CGPA Score',
    value: 8.36,
    suffix: '',
    description: 'B.Tech AI & DS at BIT',
    icon: <TrophyIcon />,
    color: '#3b82f6',
    bgGradient: 'from-blue-500/10 to-cyan-500/5',
    borderColor: 'rgba(59,130,246,0.3)',
    decimals: 2,
  },
  {
    id: 3,
    label: 'Certification',
    value: null,
    suffix: '',
    description: 'Oracle Certified Java SE 17 Developer',
    icon: <MedalIcon />,
    color: '#f97316',
    bgGradient: 'from-orange-500/10 to-red-500/5',
    borderColor: 'rgba(249,115,22,0.3)',
    isText: true,
    textValue: 'OCP',
  },
  {
    id: 4,
    label: 'Languages Known',
    value: 5,
    suffix: '+',
    description: 'Java, C++, Python, JS, SQL',
    icon: <LaptopIcon />,
    color: '#10b981',
    bgGradient: 'from-emerald-500/10 to-teal-500/5',
    borderColor: 'rgba(16,185,129,0.3)',
  },
];

export const SKILLS = {
  Languages: [
    { name: 'Java', level: 92, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg', color: '#f97316', category: 'Languages' },
    { name: 'C++', level: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg', color: '#64748b', category: 'Languages' },
    { name: 'Python', level: 72, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', color: '#3b82f6', category: 'Languages' },
    { name: 'JavaScript', level: 70, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', color: '#fbbf24', category: 'Languages' },
  ],
  Backend: [
    { name: 'Spring Boot Framework', level: 78, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg', color: '#22c55e', category: 'Backend' },
  ],
  Database: [
    { name: 'MySQL Database', level: 75, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', color: '#06b6d4', category: 'Database' },
  ],
  Frontend: [
    { name: 'React Framework', level: 68, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', color: '#38bdf8', category: 'Frontend' },
    { name: 'HTML/CSS', level: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', color: '#f43f5e', category: 'Frontend' },
    { name: 'Tailwind css', level: 70, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', color: '#38bdf8', category: 'Frontend' },
  ],
  'Version Control': [
    { name: 'Git/GitHub', level: 78, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', color: '#f97316', category: 'Version Control' },
  ],
};

// LeetCode stats are now dynamically fetched via useLeetCodeData hook

export const PROJECTS = [
  {
    id: 1,
    title: 'Spring Boot REST API Service',
    description: 'Coming Soon — Building Real World Spring Boot & React Projects',
    tags: ['Java', 'Spring Boot', 'MySQL', 'JWT', 'REST API', 'Hibernate'],
    status: 'coming-soon',
    color: '#22c55e',
    gradient: 'from-green-500/20 to-emerald-500/10',
    github: 'https://github.com/KishorS2007',
    demo: null,
    featured: true,
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
  },
  {
    id: 2,
    title: 'LeetCode Progress Tracker',
    description: 'Coming Soon — Building Real World Spring Boot & React Projects',
    tags: ['Java', 'React', 'Spring Boot', 'MySQL', 'Charts'],
    status: 'coming-soon',
    color: '#fbbf24',
    gradient: 'from-yellow-500/20 to-orange-500/10',
    github: 'https://github.com/KishorS2007',
    demo: null,
    featured: true,
    icon: <ZapIcon />,
  },
  {
    id: 3,
    title: 'AI Student Dashboard',
    description: 'Coming Soon — Building Real World Spring Boot & React Projects',
    tags: ['React', 'Python', 'Machine Learning', 'REST API', 'MySQL'],
    status: 'coming-soon',
    color: '#8b5cf6',
    gradient: 'from-purple-500/20 to-violet-500/10',
    github: 'https://github.com/KishorS2007',
    demo: null,
    featured: false,
    icon: <RobotIcon />,
  },
  {
    id: 4,
    title: 'Distributed Cache System',
    description: 'Coming Soon — Building Real World Spring Boot & React Projects',
    tags: ['Java', 'Concurrency', 'DSA', 'System Design'],
    status: 'coming-soon',
    color: '#06b6d4',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    github: 'https://github.com/KishorS2007',
    demo: null,
    featured: false,
    icon: <GearIcon />,
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'This very portfolio — a world-class premium web experience built with React, Framer Motion, Three.js, and GSAP. Features 3D particle systems, neural network animations, and holographic UI.',
    tags: ['React', 'Three.js', 'Framer Motion', 'GSAP', 'Tailwind CSS'],
    status: 'live',
    color: '#f43f5e',
    gradient: 'from-rose-500/20 to-pink-500/10',
    github: 'https://github.com/KishorS2007',
    demo: '#',
    featured: false,
    icon: <GlobeIcon />,
  },
];

export const TIMELINE = [
  {
    year: '2024',
    title: 'Joined BIT — AI & DS',
    description: 'Enrolled in B.Tech Artificial Intelligence & Data Science at Bannari Amman Institute of Technology, Sathyamangalam.',
    icon: <GraduationCapIcon />,
    color: '#3b82f6',
  },
  {
    year: '2024',
    title: 'Started Competitive Programming',
    description: 'Began solving DSA problems on LeetCode using Java and C++, building strong problem-solving and algorithmic thinking skills.',
    icon: <ZapIcon />,
    color: '#fbbf24',
  },
  {
    year: '2025',
    title: 'Frontend Development Journey',
    description: 'Learned React, JavaScript, HTML, CSS, responsive design, routing, protected routes, and API integration by building interactive web applications.',
    icon: <MonitorIcon />,
    color: '#38bdf8',
  },
  {
    year: '2025',
    title: 'Database & SQL Foundations',
    description: 'Developed expertise in MySQL, database design, relational modeling, normalization, joins, indexing, and backend data management.',
    icon: <DatabaseIcon />,
    color: '#14b8a6',
  },
  {
    year: '2026',
    title: 'Oracle Certified Java SE 17 Developer',
    description: 'Achieved Oracle Certified Professional (OCP) Java SE 17 Developer certification, validating advanced Java development skills.',
    icon: <MedalIcon />,
    color: '#f97316',
  },
  {
    year: '2026',
    title: '600+ LeetCode Problems Solved',
    description: 'Crossed 600+ problems solved on LeetCode while participating in weekly contests and strengthening expertise in DSA.',
    icon: <FlameIcon />,
    color: '#ef4444',
  },
  {
    year: '2026 – Present',
    title: 'Backend Engineering Focus',
    description: 'Building Spring Boot REST APIs, authentication systems, database-driven applications, and scalable backend architectures using Java, Spring Boot, Hibernate, and MySQL.',
    icon: <RocketIcon />,
    color: '#22c55e',
  },
];
export const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#skills', label: 'Skills' },
  { href: '#leetcode', label: 'LeetCode' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];
