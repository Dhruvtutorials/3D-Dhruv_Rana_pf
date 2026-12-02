export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  reportUrl?: string;
  accentColor: string;
  cardGradient: string;
  badgeText: string;
  artworkType: 'blockchain' | 'car' | 'wordpress' | 'shopify' | 'portfolio' | 'webgl';
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  status: string;
  institution: string;
  location: string;
  details: string;
}

export interface SkillGroup {
  id: string;
  headline: string;
  sublabel: string;
  items: string[];
  detail: string;
}

export const PROFILE = {
  name: 'Dhruv Rana',
  shortName: 'DR',
  title: 'Web Developer & Creative Developer',
  heroTitle: 'Dhruv Rana',
  heroSubtitle: 'w e b   &   c r e a t i v e   d e v e l o p e r',
  location: 'Surat, Gujarat, India',
  email: 'dhruvrana1935@gmail.com',
  phone: '+91-9870098180',
  whatsappUrl:
    'https://wa.me/919870098180?text=Hi%20Dhruv,%20I%20saw%20your%203D%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!',
  linkedinUrl: 'https://linkedin.com/in/dhruvrana26602',
  portfolioUrl: 'https://dhruvtutorials.github.io/DhruvRana/',
  resumeUrl: 'https://dhruvtutorials.github.io/DhruvRana/Dhruvrana_Resume.pdf',
  helmetCode: '24',
  bioParagraphs: [
    "I'm Dhruv Rana, a Web Developer & Creative Developer based in Surat, Gujarat, India. Currently working as a WordPress Developer at Badiya Brand while pursuing my MCA at L.J. University.",
    'After completing my BCA in 2024, I have shipped 24+ live client websites and e-commerce storefronts across WordPress, Elementor, and Shopify alongside custom React, TypeScript, PHP, Python, and MySQL applications.',
    'Through this interactive 3D journey, I wanted to blend creative WebGL engineering with my full-stack & CMS craft. Keep scrolling to explore my skills, experience, and featured work :)'
  ]
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    status: 'Pursuing',
    institution: 'L.J. University',
    location: 'Ahmedabad, Gujarat, India',
    details:
      'Advancing in enterprise computing, distributed architectures, algorithms, and full-stack web engineering.'
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    status: 'Completed – 2024',
    institution: 'M.K. Institute of Computer Studies (VNSGU)',
    location: 'Bharuch, Gujarat, India',
    details:
      'Core computer science foundations in DBMS & MySQL, Data Structures, Java, C/C++, PHP, and Web Development.'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'WordPress Developer',
    company: 'Badiya Brand',
    period: 'Nov 2025 – Present',
    location: 'Surat, Gujarat, India (On-site)',
    summary:
      'Building and maintaining production WordPress, Elementor, WooCommerce, and Shopify storefronts for commercial clients.',
    bullets: [
      'Built custom Elementor widgets, dynamic templates, and responsive sections for 20+ WordPress client sites.',
      'Engineered custom Shopify Liquid themes, product sections, and payment/logistics integrations.',
      'Optimized Core Web Vitals and page speed using WP Rocket caching, Smush, and CSS/JS minification.',
      'Managed cPanel hosting, SSL hardening, automated backups, and Git workflows.'
    ],
    stack: ['WordPress', 'Elementor', 'Shopify', 'WooCommerce', 'PHP', 'CSS3', 'JavaScript']
  },
  {
    role: 'Web Developer Intern',
    company: 'Prodigy InfoTech',
    period: 'Aug 2024 – Sep 2024',
    location: 'India (Remote)',
    summary:
      'Developed dynamic front-end interfaces and debugged RESTful PHP back-end modules in agile sprints.',
    bullets: [
      'Built responsive web pages with HTML5, CSS3, Bootstrap 5, and JavaScript.',
      'Integrated REST APIs and refined PHP server validation to reduce UI defects.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'REST APIs']
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cms',
    headline: 'WordPress & Elementor',
    sublabel: '20+ Live Client Sites · WooCommerce · Speed Optimization',
    items: ['WordPress', 'Elementor', 'WooCommerce', 'WP Rocket'],
    detail:
      'Custom Elementor dynamic templates, WooCommerce checkout pipelines, SEO hardening, and high-score Core Web Vitals tuning.'
  },
  {
    id: 'shopify',
    headline: 'Shopify & E-Commerce',
    sublabel: 'Custom Liquid Themes · Storefront Flows · App Integrations',
    items: ['Shopify', 'Liquid', 'Payment Gateways', 'Conversion UI'],
    detail:
      'Tailored Shopify storefronts with custom Liquid sections, multi-currency/gateway integration, and responsive product merchandising.'
  },
  {
    id: 'frontend',
    headline: 'React & TypeScript',
    sublabel: 'Three.js · React Three Fiber · GSAP · Modern UI',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    detail:
      'Interactive component architectures, type-safe state flows, GSAP scroll choreography, and immersive 3D WebGL interfaces.'
  },
  {
    id: 'backend',
    headline: 'PHP, Python & MySQL',
    sublabel: 'Full-Stack APIs · Django · Indexed Relational Schemas',
    items: ['PHP', 'Python', 'MySQL', 'Django'],
    detail:
      'Resilient backend endpoints, cryptographic Python/Django systems, SQL query indexing (~40% latency cuts), and XSS/SQLi defense.'
  },
  {
    id: 'craft',
    headline: 'Creative Web & UI/UX',
    sublabel: 'Interactive Storytelling · Responsive Systems · Performance',
    items: ['Three.js', 'GSAP', 'UI/UX', 'Git'],
    detail:
      'Bridging visual craft with clean engineering across desktop and mobile viewports.'
  }
];

export const ALL_CORE_SKILLS = [
  'WordPress',
  'Elementor',
  'Shopify',
  'React',
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'PHP',
  'Python',
  'MySQL'
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'votechain',
    title: 'VoteChain',
    subtitle: 'Blockchain E-Voting System',
    category: 'Python & Cryptography',
    year: '2024',
    tagline: 'Tamper-proof digital voting on a custom Python blockchain',
    description:
      'A secure electronic voting platform powered by a custom Python & Django blockchain ledger using SHA-256 block chaining, symmetric AES voter data encryption, and role-based access for Voters and Administrators.',
    highlights: [
      'Custom SHA-256 cryptographic block linkage preventing ballot tampering',
      'AES symmetric encryption protecting voter identity and ballot confidentiality',
      'Real-time verification audit trail and role-gated Admin election dashboard'
    ],
    tech: ['Python', 'Django', 'SHA-256', 'AES', 'HTML', 'CSS', 'JavaScript'],
    metrics: [
      { label: 'Audit Integrity', value: '100%' },
      { label: 'Load Fraud', value: '0' }
    ],
    reportUrl: 'https://dhruvtutorials.github.io/DhruvRana/vote-Chain-Final.pdf',
    accentColor: '#e2a3c7',
    cardGradient: 'linear-gradient(160deg, #2d1f36 0%, #5e3b56 52%, #1d1524 100%)',
    badgeText: 'BLOCKCHAIN · PYTHON',
    artworkType: 'blockchain'
  },
  {
    id: 'autospot',
    title: 'AutoSpot',
    subtitle: 'Car Rental Management',
    category: 'Full-Stack PHP & MySQL',
    year: '2024',
    tagline: 'Fleet booking platform with ~40% faster indexed queries',
    description:
      'End-to-end vehicle reservation and fleet operations platform built with PHP and MySQL. Supports live vehicle availability search, automated fare calculation, booking workflows, and indexed SQL query optimization.',
    highlights: [
      'Reduced database search latency by ~40% via composite MySQL indexing',
      'Automated date-range availability verification and dynamic fare calculation',
      'Admin fleet portal managing 50+ vehicles, customer profiles, and invoices'
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    metrics: [
      { label: 'Query Speed', value: '~40% Faster' },
      { label: 'Fleet Managed', value: '50+ Cars' }
    ],
    liveUrl: 'http://carrental-dhruv.free.nf/',
    reportUrl: 'https://dhruvtutorials.github.io/DhruvRana/Car-rental-management-project.pdf',
    accentColor: '#90d5e8',
    cardGradient: 'linear-gradient(160deg, #1b2838 0%, #3b5875 52%, #161d29 100%)',
    badgeText: 'FULL-STACK · PHP & MYSQL',
    artworkType: 'car'
  },
  {
    id: 'badiya-wordpress',
    title: 'Badiya Brand',
    subtitle: '20+ WordPress & Elementor Sites',
    category: 'WordPress · Elementor · Woo',
    year: '2025 – 2026',
    tagline: 'Commercial client websites engineered for Core Web Vitals',
    description:
      'Production WordPress & WooCommerce client builds delivered at Badiya Brand in Surat. Features bespoke Elementor widgets, dynamic CPT templates, payment gateway setups, and aggressive caching optimization.',
    highlights: [
      '20+ live production WordPress & WooCommerce commercial websites',
      'Custom Elementor sections, dynamic ACF templates, and responsive grids',
      'WP Rocket caching, Smush optimization, SSL hardening, and cPanel ops'
    ],
    tech: ['WordPress', 'Elementor', 'WooCommerce', 'PHP', 'CSS', 'JavaScript'],
    metrics: [
      { label: 'Live Sites', value: '20+' },
      { label: 'Role', value: 'WP Developer' }
    ],
    liveUrl: 'https://dhruvtutorials.github.io/DhruvRana/',
    accentColor: '#f3b79c',
    cardGradient: 'linear-gradient(160deg, #3c2630 0%, #7d4e57 52%, #241820 100%)',
    badgeText: 'WORDPRESS · ELEMENTOR',
    artworkType: 'wordpress'
  },
  {
    id: 'shopify-stores',
    title: 'Shopify Suites',
    subtitle: 'Custom Liquid Storefronts',
    category: 'Shopify · Liquid · E-Commerce',
    year: '2025 – 2026',
    tagline: 'High-converting custom Liquid e-commerce storefronts',
    description:
      'Custom-engineered Shopify storefronts featuring bespoke Liquid sections, dynamic product bundles, checkout & payment gateway integrations, and mobile-first merchandising.',
    highlights: [
      '4+ custom Shopify client storefronts launched end-to-end',
      'Custom Liquid theme customization, mega-menus, and AJAX cart drawers',
      'Integrated inventory sync, shipping partners, and analytics tracking'
    ],
    tech: ['Shopify', 'Liquid', 'JavaScript', 'HTML', 'CSS'],
    metrics: [
      { label: 'Storefronts', value: '4 Live' },
      { label: 'Focus', value: 'Conversion UX' }
    ],
    liveUrl: 'https://dhruvtutorials.github.io/DhruvRana/',
    accentColor: '#a8e6cf',
    cardGradient: 'linear-gradient(160deg, #1b322b 0%, #376654 52%, #13221e 100%)',
    badgeText: 'SHOPIFY · LIQUID',
    artworkType: 'shopify'
  },
  {
    id: 'classic-portfolio',
    title: 'Dev Portfolio V1',
    subtitle: 'Full-Stack & CMS Showcase',
    category: 'Web Engineering Archive',
    year: '2026',
    tagline: 'Original classic web engineering & CV showcase',
    description:
      'Dhruv Rana’s primary resume and engineering portfolio hosted on GitHub Pages, featuring downloadable PDF project reports, SAP & IBM certifications, and full client execution metrics.',
    highlights: [
      'Complete academic and certification record (SAP, IBM, Pixel Puzzle Winner)',
      'Direct downloadable CV and detailed project engineering reports',
      'Instant Gmail and WhatsApp inquiry integration'
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    metrics: [
      { label: 'Certifications', value: 'SAP & IBM' },
      { label: 'Live URL', value: 'GitHub Pages' }
    ],
    liveUrl: 'https://dhruvtutorials.github.io/DhruvRana/',
    accentColor: '#b7c9ff',
    cardGradient: 'linear-gradient(160deg, #1e243d 0%, #445385 52%, #14182a 100%)',
    badgeText: 'CLASSIC PORTFOLIO',
    artworkType: 'portfolio'
  },
  {
    id: 'webgl-city',
    title: '3D City Journey',
    subtitle: 'Interactive WebGL Portfolio',
    category: 'React · Three.js · GSAP',
    year: '2026',
    tagline: 'Procedural 3D cityscapes, scooter ride & skydiving world',
    description:
      'This interactive 3D experience built from scratch using React, TypeScript, Three.js, React Three Fiber, Drei, and GSAP — guiding visitors from a sunset Paris riverbank through skills avenues and cloud galleries to a daytime Atomium plaza.',
    highlights: [
      '100% procedural Three.js landmarks, Haussmann facades, character & scooter',
      'Scroll-driven spline camera choreography with GSAP letterbox transitions',
      'Web Audio procedural synth soundscape and responsive mobile joystick'
    ],
    tech: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP'],
    metrics: [
      { label: '3D Zones', value: '5 Worlds' },
      { label: 'Render', value: '60 FPS WebGL' }
    ],
    accentColor: '#f8c3d8',
    cardGradient: 'linear-gradient(160deg, #3a2338 0%, #825372 52%, #231524 100%)',
    badgeText: 'REACT · THREE.JS · GSAP',
    artworkType: 'webgl'
  }
];

export const CREDITS_TOOLS = [
  { name: 'React & TypeScript', note: 'UI & strongly-typed architecture' },
  { name: 'Three.js & React Three Fiber', note: '3D WebGL scene & custom shaders' },
  { name: '@react-three/drei', note: '3D camera, clouds, environment & helpers' },
  { name: 'GSAP & ScrollTrigger', note: 'Cinematic transitions & motion timing' },
  { name: 'Zustand', note: 'Lightweight reactive experience state' },
  { name: 'Web Audio API', note: 'Procedural ambient pad & ride FX' }
];

export const LOADING_HIGHLIGHTS = [
  { top: '24+', bottom: 'LIVE SITES' },
  { top: 'BCA', bottom: '2024 GRAD' },
  { top: 'MCA', bottom: 'L.J. UNIV' },
  { top: 'WP', bottom: 'BADIYA BRAND' },
  { top: '3D', bottom: 'WEBGL EXP' }
];
