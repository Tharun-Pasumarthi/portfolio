export type ProjectCategory = 'All' | 'Live Demos' | 'Full-Stack' | 'AI / ML' | 'Systems';

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All' | 'Live Demos'>[];
  featured?: boolean;
  starred?: boolean;
  accent: string;
  accentInk: string;
  cardBg: string;
  image?: string;
  abstractGlyph: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  year: string;
}

export const PROFILE = {
  name: 'Pasumarthi Rupa Tharun',
  shortName: 'Tharun',
  monogram: 'RT',
  role: 'Full-Stack & AI Engineer',
  location: 'India',
  email: 'contact@imtharun.com',
  resumeUrl: '/Tharun_Resume.pdf',
  github: 'https://github.com/Tharun-Pasumarthi',
  linkedin: 'https://www.linkedin.com/in/tharun-pasumarthi/',
  college: 'Sagi Rama Krishnam Raju Engineering College',
  degree: 'B.Tech in Information Technology',
  period: 'Sept 2023 – Apr 2027',
  gpa: '8.51 / 10.0',
  headline: 'I craft bold software, AI systems & fast web apps.',
  subhead:
    'IT undergrad specializing in full-stack architecture and practical AI/ML — shipping scalable products with real personality, clean engineering, and zero fluff.',
  availability: 'Open for Internships & Collabs',
};

export const PROJECTS: Project[] = [
  {
    id: 'hyperlocal',
    index: '01',
    title: 'Hyperlocal',
    tagline: 'Resume-free AI job & skill matching platform.',
    category: ['Full-Stack', 'AI / ML'],
    featured: true,
    accent: '#C8FF3E',
    accentInk: '#0D0D12',
    cardBg: '#121218',
    image: '/images/project-hyperlocal.jpg',
    abstractGlyph: '✦',
    metrics: [
      { label: 'Hiring Flow', value: 'Resume-Free' },
      { label: 'Search', value: 'Multilingual Voice' },
      { label: 'Trust Layer', value: 'Escrow + Scoring' },
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'AI Matching', 'Voice Search', 'Escrow'],
    summary:
      'A scalable AI-driven hiring platform connecting hyperlocal talent and employers without traditional resumes — powered by automated skill extraction, personalized matching, and fraud-resistant escrow workflows.',
    highlights: [
      'Engineered automated skill extraction and personalized job matching for resume-free recruitment.',
      'Implemented escrow-based payment workflows and behavior-driven trust scoring to curb fraudulent postings.',
      'Integrated real-time messaging, multilingual voice-enabled search, and automated dispute resolution.',
    ],
    githubUrl: 'https://github.com/Penjarla-adithya18/Hyperlocal',
    liveUrl: 'https://hyperlocal-sepia.vercel.app',
    year: '2026',
  },
  {
    id: 'sign-language',
    index: '02',
    title: 'Sign Language Detection',
    tagline: 'Real-time ASL gesture-to-text & speech AI.',
    category: ['AI / ML'],
    featured: true,
    accent: '#6366F1',
    accentInk: '#FFFFFF',
    cardBg: '#0F1024',
    image: undefined,
    abstractGlyph: '◈',
    metrics: [
      { label: 'Accuracy', value: '99.43%' },
      { label: 'Gestures', value: '39 Classes' },
      { label: 'Landmarks', value: '21-Point Hand' },
    ],
    stack: ['Python', 'TensorFlow', 'MediaPipe', 'OpenCV', 'Dart / Flutter'],
    summary:
      'A real-time American Sign Language recognition pipeline helping deaf and mute users communicate effortlessly by translating webcam hand gestures into structured text and speech.',
    highlights: [
      'Achieved 99.43% accuracy across precision, recall, and F1-score for 39 gesture classes (A–Z, 0–9, controls).',
      'Built a low-latency MediaPipe 21-landmark hand tracking pipeline with configurable hold detection (0.5–3.0s).',
      'Added smart typing assistance with auto-capitalization and word prediction across 300+ common words.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/SignLanguageDetection',
    year: '2026',
  },
  {
    id: 'elite-drug',
    index: '03',
    title: 'Elite Drug',
    tagline: 'Modern healthcare web platform with secure auth.',
    category: ['Full-Stack'],
    featured: true,
    starred: true,
    accent: '#10B981',
    accentInk: '#061410',
    cardBg: '#091815',
    image: '/images/project-elitedrug.jpg',
    abstractGlyph: '⬡',
    metrics: [
      { label: 'GitHub', value: 'Starred ★' },
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Auth', value: 'JWT + bcrypt' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Framer Motion', 'JWT'],
    summary:
      'A clean, healthcare-oriented full-stack web experience built with Next.js and Supabase — balancing secure JWT/bcrypt authentication with crisp, fluid UI transitions.',
    highlights: [
      'Full-stack Next.js + TypeScript architecture backed by Supabase for reliable data management.',
      'Implemented secure authentication flows with bcrypt password hashing and JSON Web Tokens.',
      'Crafted smooth, accessible page motion and responsive layouts using Tailwind CSS and Framer Motion.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/elite_drug',
    liveUrl: 'https://elite-drug.vercel.app',
    year: '2026',
  },
  {
    id: 'pawnvault',
    index: '04',
    title: 'PawnVault',
    tagline: 'Biometric digital vault for web & Android.',
    category: ['Full-Stack', 'Systems'],
    featured: true,
    accent: '#FF5C38',
    accentInk: '#FFFFFF',
    cardBg: '#161113',
    image: '/images/project-pawnvault.jpg',
    abstractGlyph: '⬢',
    metrics: [
      { label: 'Platform', value: 'Web + Android' },
      { label: 'Security', value: 'Biometric + OTP' },
      { label: 'Status', value: 'Live on Vercel' },
    ],
    stack: ['React', 'TypeScript', 'Capacitor', 'Supabase', 'Biometric Auth', 'OTP / QR'],
    summary:
      'A privacy-first digital vault application engineered to protect and manage sensitive personal content across web and native Android with biometric gating and OTP/QR workflows.',
    highlights: [
      'Packaged as a cross-platform web + Android app via Capacitor with native biometric unlock.',
      'Integrated TOTP authentication (`otpauth`), QR code sharing, and Supabase backend migrations.',
      'Shipped with a dedicated responsive marketing & download landing page on Vercel.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/PAWN',
    liveUrl: 'https://pawnvault.vercel.app',
    secondaryLiveUrl: 'https://pawnvault-rameshtechsolutions.vercel.app',
    secondaryLiveLabel: 'Landing Page',
    year: '2026',
  },
  {
    id: 'whereismybus',
    index: '05',
    title: 'WhereIsMyBus',
    tagline: 'Real-time GPS college fleet tracking.',
    category: ['Full-Stack'],
    starred: true,
    accent: '#FFB800',
    accentInk: '#0D0D12',
    cardBg: '#1A1508',
    abstractGlyph: '◎',
    metrics: [
      { label: 'GitHub', value: '1 Star ★' },
      { label: 'Roles', value: '4 Dashboards' },
      { label: 'Alerts', value: 'SOS + Geo-Fence' },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Live GPS', 'CSV Export'],
    summary:
      'Multi-role campus transit tracking system offering live GPS fleet telemetry, disconnect detection, and dedicated dashboards for Admin, Driver, Student, and Parent users.',
    highlights: [
      'Real-time map updates tracking bus status, speed, battery level, and offline timestamps.',
      'Dedicated role-based workflows across Admin, Driver, Student, and Parent portals.',
      'Built-in SOS alerts, geo-fence breach notifications, attendance tracking, and CSV export.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/WhereIsMyBus',
    year: '2026',
  },
  {
    id: 'clipmesh',
    index: '06',
    title: 'ClipMesh',
    tagline: 'Zero-knowledge encrypted clipboard sync in Rust.',
    category: ['Systems'],
    accent: '#A78BFA',
    accentInk: '#0D0D12',
    cardBg: '#14111E',
    abstractGlyph: '⌘',
    metrics: [
      { label: 'Language', value: 'Rust' },
      { label: 'Cipher', value: 'ChaCha20-Poly1305' },
      { label: 'Keys', value: 'Ed25519 + X25519' },
    ],
    stack: ['Rust', 'ChaCha20-Poly1305', 'Ed25519', 'X25519', 'E2EE Relay'],
    summary:
      'Production-oriented, privacy-first cross-platform clipboard sync and secure file transfer — ensuring cloud relays only ever see opaque ciphertext envelopes.',
    highlights: [
      'End-to-end encryption using ChaCha20-Poly1305 AEAD so plaintext never touches the server.',
      'Dual-key asymmetric identity strictly separating signing (Ed25519) and key exchange (X25519).',
      'Proof-of-possession device auth using cryptographic signatures over server nonces.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/ClipMesh',
    year: '2026',
  },
  {
    id: 'aurum-intelligence',
    index: '07',
    title: 'Aurum Intelligence',
    tagline: 'AI gold & silver market intelligence platform.',
    category: ['AI / ML', 'Full-Stack'],
    accent: '#F59E0B',
    accentInk: '#0D0D12',
    cardBg: '#18130B',
    abstractGlyph: '△',
    metrics: [
      { label: 'Markets', value: 'XAU/XAG + MCX' },
      { label: 'ML Stack', value: 'FinBERT + XGBoost' },
      { label: 'Charts', value: 'TradingView LW' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'FinBERT', 'XGBoost', 'React', 'Vite'],
    summary:
      'Full-stack precious-metals intelligence platform analyzing both international (XAUUSD, XAGUSD) and Indian (MCX) markets with NLP sentiment and ML forecasting.',
    highlights: [
      'Modular FastAPI + SQLAlchemy monolith running separate API and APScheduler worker pipelines.',
      'Integrated FinBERT sentiment analysis, XGBoost forecasting, and automated Telegram alerts.',
      'Interactive frontend charts built with React, TypeScript, Tailwind, and TradingView Lightweight Charts.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/aurum-intelligence',
    year: '2026',
  },
  {
    id: 'self-portrait',
    index: '08',
    title: 'Self Portrait',
    tagline: 'Interactive canvas tribute weaving 182 names.',
    category: ['Full-Stack'],
    accent: '#F472B6',
    accentInk: '#0D0D12',
    cardBg: '#1A0F18',
    abstractGlyph: '✿',
    metrics: [
      { label: 'Canvas', value: '182 Names' },
      { label: 'Engine', value: 'HTML5 2D' },
      { label: 'Status', value: 'Live on Vercel' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'Canvas 2D', 'Web Audio'],
    summary:
      'A cinematic typographic portrait celebrating B.Tech friends and the SRKR Coding Club family — weaving 182 unique names into a zoomable particle-morphing artwork.',
    highlights: [
      'Custom HTML5 Canvas 2D particle & shape-morphing engine with smooth scroll scrubbing.',
      'Includes macro zoom-out, feature spotlight tour, instant friend-name search, and unit tests.',
      'Optional ambient soundscape synthesized cleanly via the Web Audio API.',
    ],
    githubUrl: 'https://github.com/Tharun-Pasumarthi/Self_Potrait',
    liveUrl: 'https://selfpotrait.vercel.app',
    year: '2026',
  },
];

export const EXPERIENCE = [
  {
    role: 'Web Developer Intern',
    company: 'Elevate Labs',
    location: 'Remote',
    period: 'Aug 2025 – Present',
    badge: 'Current',
    accent: '#C8FF3E',
    bullets: [
      'Implemented responsive, user-friendly interfaces using React, HTML, CSS, and JavaScript.',
      'Launched CollegeCrafter, a production-ready web application deployed on Netlify.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    company: 'E-commerce Product Showcase',
    location: 'Client Project',
    period: '2025',
    badge: 'Shipped',
    accent: '#FF5C38',
    bullets: [
      'Delivered a responsive product showcase platform focused on brand clarity and engagement.',
      'Tailored layout hierarchy and mobile performance to maximize client visibility.',
    ],
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'Eduskills',
    location: 'Remote',
    period: 'Oct 2024 – Dec 2024',
    badge: 'Completed',
    accent: '#6366F1',
    bullets: [
      'Engineered full-stack applications integrating backend REST services and relational/NoSQL databases.',
      'Strengthened end-to-end architecture habits from API design through deployment.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    tag: '01 / CORE',
    color: '#FF5C38',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'SQL', 'Rust'],
  },
  {
    title: 'Frameworks & Web',
    tag: '02 / BUILD',
    color: '#C8FF3E',
    items: ['React', 'Next.js', 'Spring Boot', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    title: 'Databases & Cloud',
    tag: '03 / DATA',
    color: '#10B981',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'MySQL', 'Firebase', 'Vercel', 'Netlify'],
  },
  {
    title: 'AI & Computer Vision',
    tag: '04 / INTELLIGENCE',
    color: '#6366F1',
    items: ['TensorFlow', 'OpenCV', 'MediaPipe', 'FinBERT', 'XGBoost', 'Data Preprocessing', 'Model Training'],
  },
  {
    title: 'Cybersecurity & Honors',
    tag: '05 / DEFENSE',
    color: '#FF001F',
    items: ['ENSA', 'SRWE', 'Cyber Operations', 'Ethical Hacking', 'E2EE & Cryptography', 'JWT / OTP / Biometrics', 'Blockchain'],
  },
];

export const CREDLY_URL = 'https://www.credly.com/users/pasumarthi-rupa-tharun';

export const CERTIFICATIONS = [
  {
    title: 'Ethical Hacking',
    issuer: 'NPTEL',
    badge: 'Cybersecurity',
  },
  {
    title: 'Cyber Security and Privacy',
    issuer: 'NPTEL',
    badge: 'Security',
  },
  {
    title: 'Blockchain and its Applications',
    issuer: 'NPTEL',
    badge: 'Web3 / Crypto',
  },
  {
    title: 'Cisco Networking & Cyber Badges',
    issuer: 'Credly (ENSA · SRWE · Cyber Ops)',
    badge: 'Verified Badges',
  },
  {
    title: 'DSA using Java',
    issuer: 'Apna College',
    badge: 'Algorithms',
  },
  {
    title: 'Java (3-Star) & SQL (Basic)',
    issuer: 'HackerRank',
    badge: 'Core CS',
  },
];

export const LINKEDIN_CERTS_URL =
  'https://www.linkedin.com/in/tharun-pasumarthi/details/certifications/';

export interface ConsistencyItem {
  platform: string;
  baseStreak: number;
  /** YYYY-MM-DD anchor date in IST (Asia/Kolkata) when baseStreak was exact */
  anchorDate: string;
  unit: string;
  label: string;
  detail: string;
  accent: string;
  badge: string;
  logo: string;
  logoType: 'svg' | 'icon';
  inviteUrl: string;
  inviteLabel: string;
  buddyCode?: string;
}

/**
 * Calculates live daily streak (+1 every calendar day in IST / Asia/Kolkata).
 * To resync later, just update `baseStreak` and `anchorDate`.
 */
export function getLiveStreak(baseStreak: number, anchorDate: string): number {
  const istNow = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  const [ay, am, ad] = anchorDate.split('-').map(Number);
  const [ny, nm, nd] = istNow.split('-').map(Number);
  const anchorUtc = Date.UTC(ay, am - 1, ad);
  const todayUtc = Date.UTC(ny, nm - 1, nd);
  const diffDays = Math.max(0, Math.floor((todayUtc - anchorUtc) / 86_400_000));
  return baseStreak + diffDays;
}

export const CONSISTENCY: ConsistencyItem[] = [
  {
    platform: 'Duolingo',
    baseStreak: 365,
    anchorDate: '2026-12-29',
    unit: 'DAY STREAK',
    label: 'Learning German',
    detail: 'Showing up every single day (+1 daily) — proof of long-term consistency and focus.',
    accent: '#58CC02',
    badge: '🇩🇪 German',
    logo: '/images/duolingo-logo.svg',
    logoType: 'svg',
    inviteUrl: 'https://www.duolingo.com/profile/TharunPasu4?via=share_profile_link',
    inviteLabel: 'Add Buddy',
  },
  {
    platform: 'Airlearn',
    baseStreak: 65,
    anchorDate: '2026-12-29',
    unit: 'DAY STREAK',
    label: 'Learning Kannada',
    detail: 'Building daily cross-cultural communication habits (+1 daily) alongside engineering & cybersecurity.',
    accent: '#FFCE00',
    badge: '🇮🇳 Kannada',
    logo: '/images/airlearn-logo.png',
    logoType: 'icon',
    inviteUrl: 'https://join.airlearn.com/aybs/o7iedb2o',
    inviteLabel: 'Start Buddy Streak',
    buddyCode: 'MNXOVT4835',
  },
];

export const RECOGNITION = [
  {
    tag: 'HACKATHON',
    title: '3rd Prize — Udbhav2K26',
    detail: 'National-level hackathon podium finish building under real-world pressure.',
    accent: '#FFB800',
  },
  {
    tag: 'LEADERSHIP · TREASURER',
    title: 'Treasurer — SRKR Coding Club',
    detail: 'Active Treasurer & Exec Body Member. Organized 7+ workshops, 2 hackathons (HackOverflow-2K25 & HackOverflow-2K26), and student awareness events.',
    accent: '#FF5C38',
  },
  {
    tag: 'HONORS DEGREE',
    title: 'IT Honors · Cyber & Net',
    detail: 'Additional Honors coursework covering ENSA, SRWE, and Cyber Operations alongside B.Tech IT.',
    accent: '#10B981',
  },
  {
    tag: 'ACADEMICS',
    title: '8.51 / 10.0 GPA',
    detail: 'B.Tech in Information Technology + IT Honors at Sagi Rama Krishnam Raju Engineering College (2023–2027).',
    accent: '#6366F1',
  },
];

export const MOMENTS = [
  {
    id: 'udbhav-2k26',
    title: 'Udbhav-2K26 Podium Finish',
    tag: '3RD PRIZE · NATIONAL HACKATHON',
    caption: 'Team moment receiving our prize at Udbhav-2K26 national-level hackathon at SRKR Engineering College.',
    image: '/images/udbhav-2k26.jpg',
    year: '2026',
  },
  {
    id: 'coding-club-family',
    title: 'SRKR Coding Club Family',
    tag: 'TREASURER · HACKOVERFLOW-2K26',
    caption: 'With the crew behind 7+ technical workshops, HackOverflow-2K25, HackOverflow-2K26 & student awareness events.',
    image: '/images/coding-club-family.jpg',
    year: '2026',
  },
];

export const MARQUEE_ITEMS = [
  'FULL-STACK SYSTEMS',
  'AI & COMPUTER VISION',
  'ZERO-KNOWLEDGE RUST',
  '3RD PRIZE UDBHAV2K26',
  'LIVE ON VERCEL',
  'ELEVATE LABS INTERN',
  'SRKR CODING CLUB',
  'OPEN SOURCE BUILDER',
];
