/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'SHUBHAM MEHTA', // shown in navbar, footer, hero, about
  pageTitle: 'SHUBHAM MEHTA – ASPIRING SOFTWARE DEVELOPER', // browser tab title
  role: 'ASPIRING SOFTWARE DEVELOPER', // footer subtitle
  email: 'subhammehta702@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '8799374334',
  whatsappMessage: 'Hi, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'STUDENT • AI & ML | Python Development | AI Automation | Web Development',
  headline: 'SHUBHAM MEHTA', // big text, use CAPS
  roles: ['AI & ML Developer', 'Python Developer'] as [string, string],
  tagline: '"Building intelligent solutions with AI, Python, and innovative technology to solve real-world problems."',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red.png', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Your Name',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'I build AI-powered applications and innovative software solutions that turn ideas into reality.',
  redWords: ['AI-POWERED', 'INNOVATION'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'AI & ML Developer · CSE Student · Problem Solver',
  portrait: '/media/profile.png', // 4:5 portrait photo
  portraitAlt: 'Portrait of Your Name',
  portraitCaption: 'AI & ML Developer', // small red text under the name on the photo
  paragraphs: [
  'I am a Computer Science student specializing in Artificial Intelligence and Machine Learning, passionate about building AI-powered applications, developing software, and exploring innovative technologies.',

  'I enjoy turning ideas into practical solutions through coding, creativity, and problem-solving. I am constantly learning, experimenting with new technologies, and looking for opportunities to collaborate, build impactful projects, and grow as a developer.',
],
  technologies: ['Python', 'C Programming', 'HTML & CSS', 'JavaScript', 'Git & GitHub', 'AI & Machine Learning'],
  focus: ['Artificial Intelligence', 'AI-Powered Applications', 'Software Development'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Shubhammehta707' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/shubham-mehta-372b30418' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Python', category: 'Programming · Problem Solving', level: 'Beginner' },
  { name: 'AI & Machine Learning', category: 'Artificial Intelligence · LLMs', level: 'Learning' },
  { name: 'Workflow Automation', category: 'Make.com · Google Workspace', level: 'Beginner' },
  { name: 'Web Development', category: 'HTML · CSS · Web Technologies', level: 'Learning' },
  { name: 'Git & GitHub', category: 'Version Control · Collaboration', level: 'Beginner' },
  { name: 'Prompt Engineering', category: 'AI Tools · LLM Applications', level: 'Learning' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = ['Python', 'HTML', 'CSS', 'JavaScript', 'GitHub', 'MySQL'];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'project-one',
    kind: 'software',
    title: 'Castora Pro',
    subtitle: 'Cross-Platform Screen Casting',
    category: 'Software Development',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description: 'A cross-platform screen-casting project designed for macOS, Android and Android TV. Its architecture focuses on secure pairing, local network discovery and WebRTC-based streaming.',
    tags: ['WebRTC', 'Swift', 'Kotlin', 'TypeScript'],
    repoUrl: 'https://github.com/Pratyushsharma28/Castora-Pro',
    liveUrl: 'https://castora-pro-2.onrender.com/',
  },
  {
    id: 'project-two',
    kind: 'software',
    title: 'Exam Nova AI',
    subtitle: 'AI-Powered Learning & Quiz Platform',
    category: 'AI / EdTech',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description: 'An interactive CBSE Class 12 quiz platform with subject-wise practice, instant feedback, performance tracking, and configurable AI question generation.',
    tags: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Shubhammehta707/Exam-Nova-AI',
    liveUrl: 'https://examnovaai.netlify.app/',
  },
  {  id: 'project-three',
    kind: 'software',
    title: 'Scope Shield AI',
    subtitle: 'AI-Powered Security Analysis Platform',
    category: 'AI / Cybersecurity',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description: 'An AI-powered project focused on identifying potential security risks and helping users understand and assess vulnerabilities.',
    tags: ['AI', 'Python', 'Cybersecurity'],
    repoUrl: 'https://github.com/Pratyushsharma28/Scope-shield-Ai',
    liveUrl: 'https://scope-shield-ai.netlify.app/',
  },
  {
    id: 'project-four',
    kind: 'software',
    title: 'Personal Contact Book',
    subtitle: 'Command-Line Contact Management Application',
    category: 'Python Development',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description: 'A Python-based contact management application that allows users to add, view, search, update, and delete contact information.',
    tags: ['Python', 'Lists', 'Functions', 'CRUD Operations'],
    repoUrl: 'https://github.com/Shubhammehta707/Mini-Python-Project'
  },
  {
    id: 'project-five',
    kind: 'software',
    title: 'Odin Recipes',
    subtitle: 'Indian Street Food Recipe Website',
    category: 'Web Development',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description: 'A beginner-friendly recipe website featuring popular Indian street foods, with a homepage and separate pages for individual recipes.',
    tags: ['HTML5', 'Web Development', 'Multi-page Website'],
    repoUrl: 'https://github.com/Shubhammehta707/odin-recipes',
  },
  {
    id: 'project-six',
    kind: 'software',
    title: 'TeamMatch AI',
    subtitle: 'Graph-Powered Team Recommendation Platform',
    category: 'AI / Hackathon',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description: 'A platform concept that helps students discover complementary teammates based on skills, interests, and project goals, with explainable recommendations and graph visualization.',
    tags: ['TypeScript', 'Neo4j', 'Graph Technology'],
    repoUrl: 'https://github.com/Shubhammehta707/Team-Match-AI',
    liveUrl: 'https://team-match-ai-lilac.vercel.app/',
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export interface ServicePricing {
  id: string;
  title: string;
  priceLabel: string;
  price: string;
  featured?: boolean;
}

export const SERVICES_PRICING: readonly ServicePricing[] = [];

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 5, suffix: '+', label: 'Projects Built' },
  { id: 'stat-2', value: 10, suffix: '+', label: 'Hackathons & Events' },
  { id: 'stat-3', value: 3, suffix: '+', label: 'Technologies Explored' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
