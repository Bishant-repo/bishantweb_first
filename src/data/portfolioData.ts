export interface OrbitNode {
  id: string;
  label: string;
  shortTag: string;
  category: 'Cloud' | 'Systems' | 'Management' | 'Innovation';
  description: string;
  experienceNote: string;
  targetSection: string;
  targetLabel: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  status?: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  website?: string;
  evidenceImage?: string;
  evidenceCaption?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: 'Sustainability & Research' | 'Cloud & Infrastructure' | 'Entrepreneurship & Web';
  coverImage: string;
  secondaryImage?: string;
  overview: string;
  problemAndApproach: string;
  technologies: string[];
  role: string;
  status: string;
  metrics?: { label: string; value: string }[];
  externalLinks: { label: string; url: string; primary?: boolean }[];
  researchLink?: boolean;
}

export interface ExpertiseDomain {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'cyan' | 'blue' | 'indigo';
  items: {
    name: string;
    context: string;
    focus: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Academic' | 'Innovation & Hackathons' | 'Leadership' | 'Athletics';
  summary: string;
  image: string;
  secondaryImages?: { src: string; caption: string }[];
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  shortName: string;
  issuer: string;
  date: string;
  category: 'Cloud & Infrastructure' | 'Project Management' | 'Software & Systems' | 'In Preparation';
  status: 'Verified Credential' | 'Completed Training' | 'In Preparation';
  image?: string;
  verifyUrl?: string;
  summary: string;
}

export const SITE_CONFIG = {
  fullName: 'Bishant Prasad Bidari',
  firstName: 'Bishant',
  websiteUrl: 'https://bishantprasadbidari.com.np',
  email: 'bidaribishant07@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bishant-prasad-bidari-9a0314285/',
  github: 'https://github.com/Bishant-repo',
  vayuUrl: 'https://vayutechlabs.com',
  location: 'Kathmandu, Nepal',
  availability: 'Kathmandu, Nepal | Open to Professional Opportunities & Collaborations',
  tagline:
    'Exploring cloud infrastructure, digital innovation, and technology management from Kathmandu, Nepal.',
  cvPath: '/assets/documents/Bishant-Prasad-Bidari-CV.pdf',
  cvFilename: 'Bishant-Prasad-Bidari-CV.pdf',
  portraits: {
    hero: '/assets/profile/hero-portrait.jpg',
    heroCutout: '/assets/profile/hero-portrait-cutout.webp',
    heroCutoutFallback: '/assets/profile/hero-portrait-cutout.png',
    about: '/assets/profile/about-portrait.jpg',
    kathmandu: '/assets/profile/kathmandu-portrait.jpg',
  },
} as const;

export const HERO_CONTENT = {
  eyebrow: 'TECHNOLOGY · INNOVATION · LEADERSHIP',
  heading: 'Building Technology. Connecting Possibilities.',
  description:
    "I'm a technology professional exploring cloud infrastructure, digital innovation and technology management. I enjoy building practical solutions, developing ideas and connecting technology with meaningful outcomes.",
  primaryCta: { label: 'Explore My Work', href: '#projects' },
  secondaryCta: { label: 'Download My CV', href: SITE_CONFIG.cvPath },
  locationNote: SITE_CONFIG.availability,
};

export const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'cloud-computing',
    label: 'Cloud Computing',
    shortTag: 'Multicloud',
    category: 'Cloud',
    description:
      'Hands-on exposure to private and public cloud architectures, hyperconverged multicloud operations, and resilient service deployment.',
    experienceNote: 'Nutanix NCP-MCI 7 & NCA 7 certified · Ongoing AWS apprenticeship',
    targetSection: '#certifications',
    targetLabel: 'View Cloud Credentials',
    angleDeg: -145,
    ring: 'outer',
  },
  {
    id: 'aws',
    label: 'AWS',
    shortTag: 'Apprenticeship',
    category: 'Cloud',
    description:
      'Active AWS Cloud Engineering apprenticeship focused on core compute, storage, IAM, VPC networking, and Solutions Architect fundamentals.',
    experienceNote: 'Ongoing Apprenticeship at Adex International / Tekbay Academy',
    targetSection: '#experience',
    targetLabel: 'See Apprenticeship Timeline',
    angleDeg: -102,
    ring: 'inner',
  },
  {
    id: 'it-infrastructure',
    label: 'IT Infrastructure',
    shortTag: 'Data Center',
    category: 'Cloud',
    description:
      'Practical internship experience supporting private cloud clusters, server environments, system administration, and data-center operations.',
    experienceNote: 'IT Infrastructure & Cloud Engineer Intern at Digital Network Solution',
    targetSection: '#experience',
    targetLabel: 'Explore Experience',
    angleDeg: -52,
    ring: 'outer',
  },
  {
    id: 'virtualization',
    label: 'Virtualization',
    shortTag: 'AHV · Hypervisors',
    category: 'Systems',
    description:
      'Working knowledge of virtual machine lifecycle management, resource allocation, cluster operations, and hyperconverged infrastructure.',
    experienceNote: 'Nutanix multicloud labs & private cloud internship exposure',
    targetSection: '#projects',
    targetLabel: 'View Infrastructure Work',
    angleDeg: -12,
    ring: 'inner',
  },
  {
    id: 'networking',
    label: 'Networking',
    shortTag: 'VPC · TCP/IP',
    category: 'Systems',
    description:
      'Solid grounding in subnetting, routing fundamentals, DNS, firewalls, and connectivity troubleshooting across enterprise and cloud labs.',
    experienceNote: 'Google IT Support Certificate & infrastructure internship',
    targetSection: '#expertise',
    targetLabel: 'Inspect Expertise Grid',
    angleDeg: 28,
    ring: 'outer',
  },
  {
    id: 'linux',
    label: 'Linux',
    shortTag: 'CLI · Admin',
    category: 'Systems',
    description:
      'Comfortable working in Linux environments for server configuration, shell workflows, package management, and cloud deployment labs.',
    experienceNote: 'Applied across AWS sandboxes & DevOps bootcamp labs',
    targetSection: '#blog',
    targetLabel: 'Read Linux & Cloud Notes',
    angleDeg: 70,
    ring: 'inner',
  },
  {
    id: 'devops',
    label: 'DevOps',
    shortTag: 'CI/CD · Git',
    category: 'Systems',
    description:
      'Building fluency in Git workflows, containerization basics, automated static deployments, and cloud operations practices.',
    experienceNote: '24-hr Cloud & DevOps Bootcamp + Cloudflare Pages / GitHub workflows',
    targetSection: '#projects',
    targetLabel: 'Explore Technical Labs',
    angleDeg: 112,
    ring: 'outer',
  },
  {
    id: 'tech-management',
    label: 'Technology Management',
    shortTag: 'BIM · Strategy',
    category: 'Management',
    description:
      'Bridging technical feasibility with business goals—aligning product scope, documentation, and digital strategy with stakeholder outcomes.',
    experienceNote: 'Business Information Management graduate · Founder at Vayu Tech Labs',
    targetSection: '#about',
    targetLabel: 'Read About Me',
    angleDeg: 148,
    ring: 'inner',
  },
  {
    id: 'project-coordination',
    label: 'Project Coordination',
    shortTag: 'Agile · Scrum',
    category: 'Management',
    description:
      'Structured delivery across sprint planning, Kanban boards, cross-functional coordination, and clear technical & stakeholder documentation.',
    experienceNote: 'Google Project Management & Skill Lab Agile/Scrum training',
    targetSection: '#expertise',
    targetLabel: 'See Management Skills',
    angleDeg: 178,
    ring: 'outer',
  },
  {
    id: 'research-innovation',
    label: 'Research & Innovation',
    shortTag: 'HCI · SDG 13',
    category: 'Innovation',
    description:
      'Conducting empirical mixed-methods HCI evaluation and building sustainability-focused digital products validated with real users.',
    experienceNote: 'Author of GreenTrack empirical evaluation study (N = 32)',
    targetSection: '#research',
    targetLabel: 'Read Research Showcase',
    angleDeg: -178,
    ring: 'inner',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  heading: 'Technology Meets Purpose.',
  paragraphs: [
    "I'm a Business Information Management graduate with interests spanning technology infrastructure, cloud computing, IT management and digital innovation.",
    'My journey combines practical technical experience, entrepreneurship, research and leadership. I enjoy understanding how technology works, how teams deliver solutions and how ideas can become useful products.',
  ],
  pillars: [
    {
      title: 'Cloud & Systems Foundation',
      detail: 'Multicloud infrastructure credentials, private cloud internship experience, and ongoing AWS architecture apprenticeship.',
    },
    {
      title: 'Venture & Delivery Mindset',
      detail: 'Leading Vayu Technology Labs while coordinating practical digital products using Agile, Scrum, and Kanban workflows.',
    },
    {
      title: 'Empirical Research & Leadership',
      detail: 'Evaluating sustainability technology through mixed-methods HCI research alongside campus leadership and hackathon wins.',
    },
  ],
  cta: { label: 'Discover My Journey', href: '#experience' },
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'vayu-tech-labs',
    role: 'Founder & CEO',
    organization: 'Vayu Technology Labs',
    period: 'Present',
    status: 'Entrepreneurial Venture',
    location: 'Kathmandu, Nepal',
    summary:
      'Leading an independent digital technology initiative focused on practical web solutions, creative technology, and digital strategy for emerging brands and businesses.',
    highlights: [
      'Directing product vision, client discovery, project scoping, and delivery timelines across web and brand initiatives.',
      'Designing and shipping responsive digital storefronts and static web architectures deployed on modern cloud edge platforms.',
      'Translating business objectives into structured roadmaps, clean UI systems, and maintainable technical documentation.',
    ],
    technologies: ['Digital Strategy', 'Web Architecture', 'Project Coordination', 'Cloudflare Pages', 'UI/UX'],
    website: 'https://vayutechlabs.com',
    evidenceImage: '/assets/projects/vayu-tech-labs-cover.jpg',
    evidenceCaption: 'Vayu Technology Labs — Creative technology & digital product studio',
  },
  {
    id: 'adex-aws-apprentice',
    role: 'AWS Cloud Engineering Apprentice',
    organization: 'Adex International / Tekbay Academy',
    period: 'Ongoing Apprenticeship',
    status: 'In Progress — Not Yet Certified',
    location: 'Kathmandu, Nepal',
    summary:
      'Structured professional cloud engineering apprenticeship building practical fluency in AWS services, resilient cloud architecture, and AWS Solutions Architect – Associate exam preparation.',
    highlights: [
      'Hands-on sandbox labs across AWS core services: EC2, S3, IAM least-privilege policies, VPC networking, and static hosting patterns.',
      'Studying Well-Architected Framework pillars—operational excellence, security, reliability, performance efficiency, and cost optimization.',
      'Status transparency: Actively progressing through the apprenticeship and Solutions Architect Associate preparation track (certification not yet completed).',
    ],
    technologies: ['AWS Services', 'Cloud Architecture', 'VPC & IAM', 'Linux Labs', 'SAA Preparation'],
    evidenceImage: '/assets/projects/cloud-infrastructure-cover.jpg',
    evidenceCaption: 'Hands-on AWS cloud architecture labs and Solutions Architect preparation',
  },
  {
    id: 'dns-cloud-intern',
    role: 'IT Infrastructure & Cloud Engineer Intern',
    organization: 'Digital Network Solution (DNS)',
    period: '12-Week Internship, 2026',
    status: 'Infrastructure & Private Cloud',
    location: 'Kathmandu, Nepal',
    summary:
      'Supported enterprise private-cloud and infrastructure operations involving Nutanix hyperconverged clusters, virtualization, Windows/Linux servers, networking, and physical data-center migration.',
    highlights: [
      'Installed Windows and Linux Server on cloud environments, partitioned storage, and configured and created virtual machines.',
      'Assisted in preparing a three-node Nutanix cluster using Nutanix Foundation and gained hands-on exposure to Prism Central.',
      'Supported end-to-end data-center migration activities—including planning, shutdown coordination, equipment disconnection, relocation, rack placement, and cabling.',
    ],
    technologies: ['Nutanix Foundation', 'Prism Central', 'Virtualization', 'Windows / Linux Server', 'Data-Center Migration', 'Networking'],
    evidenceImage: '/assets/certificates/nutanix-ncp-mci-7.jpg',
    evidenceCaption: 'Nutanix Certified Professional – Multicloud Infrastructure 7 credential earned following infrastructure exposure',
  },
  {
    id: 'buddha-publications-it',
    role: 'IT Support Intern',
    organization: 'Buddha Publications Pvt. Ltd.',
    period: 'Jan 2026 – Apr 2026',
    status: 'IT Operations & Support',
    location: 'Kathmandu, Nepal',
    summary:
      'Provided frontline hardware, software, and network support for end users, assisting with system configuration, routine maintenance, and application support.',
    highlights: [
      'Diagnosed and resolved desktop hardware, OS, local network, and application issues for editorial and administrative staff.',
      'Assisted with workstation configuration, software updates, and preventive maintenance to keep daily publishing operations reliable.',
      'Built systematic incident-triage and user communication habits grounded in IT support best practices.',
    ],
    technologies: ['Technical Troubleshooting', 'Hardware & Software Support', 'Network Support', 'System Configuration'],
    evidenceImage: '/assets/certificates/google-it-support.jpg',
    evidenceCaption: 'Google IT Support Professional Certificate complementing hands-on IT support work',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'greentrack',
    name: 'GreenTrack',
    tagline: 'Gamified Carbon Footprint Tracking & Sustainability Platform',
    category: 'Sustainability & Research',
    coverImage: '/assets/projects/greentrack-cover.jpg',
    secondaryImage: '/assets/projects/greentrack-ui.jpg',
    overview:
      'A gamified web-based personal carbon footprint tracking platform encouraging sustainable daily habits through transportation, diet, and energy activity logging, emissions analytics, eco-tips, climate quizzes, and an in-app carbon offset marketplace.',
    problemAndApproach:
      'Most web carbon calculators are one-off static forms that users abandon immediately. GreenTrack pairs a four-tier Python Flask + MySQL architecture and Chart.js trend visualizations with daily streaks, milestone badges, and structured empirical HCI evaluation (N = 32 verified first-time users) to measure real usability and identify mental-model friction.',
    technologies: ['Python', 'Flask', 'MySQL', 'HTML5 / CSS3', 'JavaScript', 'Bootstrap 5', 'Chart.js'],
    role: 'Creator, Full-Stack Developer & Lead Researcher (Team Green Stack — 1st Place & Best Product Pitch, Hack4Sustainability 2025)',
    status: 'Working Platform · Empirical Manuscript Under Review',
    metrics: [
      { label: 'Calculator Reliability', value: '4.88 / 5.0' },
      { label: 'Dashboard Clarity', value: '4.84 / 5.0' },
      { label: 'Evaluation Sample', value: 'N = 32 Users' },
    ],
    externalLinks: [
      { label: 'View GitHub Repository', url: 'https://github.com/Bishant-repo/GreenTrack', primary: true },
      { label: 'Jump to Research Showcase', url: '#research' },
    ],
    researchLink: true,
  },
  {
    id: 'cloud-infrastructure-labs',
    name: 'Cloud & Infrastructure Labs',
    tagline: 'Multicloud Virtualization, AWS Sandboxes & Static Cloud Deployments',
    category: 'Cloud & Infrastructure',
    coverImage: '/assets/projects/cloud-infrastructure-cover.jpg',
    overview:
      'A practical body of cloud and infrastructure engineering work spanning private cloud virtualization, Nutanix multicloud administration, AWS sandbox architecture experiments, Linux server configuration, and edge-deployed static applications.',
    problemAndApproach:
      'Focused on bridging theoretical cloud certification concepts with repeatable hands-on execution—configuring secure IAM boundaries, testing static web assets in AWS sandbox environments, practicing Linux server administration, and documenting reproducible networking topologies.',
    technologies: ['AWS Sandbox', 'Nutanix Multicloud', 'Virtualization', 'Linux', 'Networking', 'Git & CI/CD', 'Cloudflare Pages'],
    role: 'Cloud Engineer Intern / Apprentice & Lab Builder',
    status: 'Active & Ongoing Practice',
    metrics: [
      { label: 'Nutanix Credentials', value: 'NCP-MCI 7 & NCA 7' },
      { label: 'Bootcamp Training', value: '24-hr Cloud & DevOps' },
      { label: 'Current Focus', value: 'AWS Architecture' },
    ],
    externalLinks: [
      { label: 'AWS Sandbox Repo', url: 'https://github.com/Bishant-repo/sandbox_website', primary: true },
      { label: 'Explore All GitHub Repos', url: 'https://github.com/Bishant-repo' },
    ],
  },
  {
    id: 'vayu-technology-labs',
    name: 'Vayu Technology Labs',
    tagline: 'Entrepreneurial Venture & Practical Digital Products',
    category: 'Entrepreneurship & Web',
    coverImage: '/assets/projects/vayu-tech-labs-cover.jpg',
    overview:
      'My entrepreneurial venture focused on creative technology, digital strategy, and modern web engineering—delivering tailored digital storefronts and business websites including Paila Outdoor and Bidhan Enterprises.',
    problemAndApproach:
      'Local growing businesses often struggle with slow, generic templates that fail to communicate brand quality. Through Vayu Technology Labs, I pair structured project coordination and discovery with fast, static-first web architectures that load cleanly and stay easy for owners to maintain.',
    technologies: ['React', 'Vite', 'Static Web Architecture', 'Digital Strategy', 'UI Design', 'Cloudflare Edge'],
    role: 'Founder & CEO — Strategy, Client Coordination & Technical Delivery',
    status: 'Active Venture',
    metrics: [
      { label: 'Venture Role', value: 'Founder & CEO' },
      { label: 'Selected Builds', value: 'Paila · Bidhan Ent.' },
      { label: 'Delivery Model', value: 'Static-First Edge' },
    ],
    externalLinks: [
      { label: 'Visit vayutechlabs.com', url: 'https://vayutechlabs.com', primary: true },
      { label: 'Paila Outdoor Repo', url: 'https://github.com/Bishant-repo/paila_outdoor' },
    ],
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure',
    subtitle: 'Private cloud operations, multicloud virtualization, and active AWS architecture learning.',
    accent: 'sky',
    items: [
      { name: 'AWS Learning & Practical Labs', context: 'Ongoing Apprenticeship', focus: 'EC2, S3, IAM, VPC & architecture labs' },
      { name: 'Virtualization', context: 'Internship & Certified', focus: 'VM lifecycle, compute & storage pools' },
      { name: 'Nutanix Infrastructure Exposure', context: 'NCP-MCI 7 & NCA 7', focus: 'Hyperconverged multicloud administration' },
      { name: 'Server Environments', context: 'Hands-On Operations', focus: 'Configuration, health checks & maintenance' },
      { name: 'Networking Fundamentals', context: 'IT Support & Labs', focus: 'TCP/IP, subnetting, DNS & diagnostics' },
    ],
  },
  {
    id: 'development-systems',
    title: 'Development & Systems',
    subtitle: 'Building full-stack prototypes, relational backends, and reliable web interfaces.',
    accent: 'cyan',
    items: [
      { name: 'Python', context: 'Applied Projects', focus: 'Flask REST APIs, backend logic & scripts' },
      { name: 'Java', context: 'Duke Honors Certified', focus: 'Object-oriented problem solving & software design' },
      { name: 'MySQL', context: 'Relational Modeling', focus: 'Normalized schemas, foreign keys & queries' },
      { name: 'Linux Fundamentals', context: 'CLI & Server Labs', focus: 'Shell workflows, permissions & services' },
      { name: 'Git', context: 'Version Control', focus: 'Branching, collaboration & deployment pipelines' },
      { name: 'Web Technologies', context: 'Modern Frontend', focus: 'HTML5, CSS3, JavaScript, React & Tailwind' },
    ],
  },
  {
    id: 'technology-management',
    title: 'Technology Management',
    subtitle: 'Turning ideas into structured execution across teams, milestones, and stakeholders.',
    accent: 'blue',
    items: [
      { name: 'Project Coordination', context: 'Venture & Academic', focus: 'Scoping, timelines, risk tracking & delivery' },
      { name: 'Agile & Scrum', context: 'Certified Training', focus: 'Iterative sprints, backlog refinement & reviews' },
      { name: 'Kanban', context: 'Visual Flow', focus: 'WIP visibility and continuous task throughput' },
      { name: 'Documentation', context: 'Technical & Business', focus: 'Architecture specs, user guides & reports' },
      { name: 'Stakeholder Communication', context: 'Leadership & Clients', focus: 'Aligning technical progress with real needs' },
    ],
  },
  {
    id: 'research-innovation',
    title: 'Research & Innovation',
    subtitle: 'Evidence-based inquiry connecting human-centered design with sustainability impact.',
    accent: 'indigo',
    items: [
      { name: 'Applied Research', context: 'Mixed-Methods HCI', focus: 'Questionnaire design, Likert & thematic analysis' },
      { name: 'Product Development', context: 'Hackathons & Venture', focus: 'Rapid prototyping from problem to pitch' },
      { name: 'Sustainability Technology', context: 'SDG 13 Alignment', focus: 'Eco-feedback systems & carbon literacy tools' },
      { name: 'Problem-Solving', context: 'Cross-Disciplinary', focus: 'Synthesizing engineering, business & UX trade-offs' },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hack4sustainability',
    title: 'Hack4Sustainability 2025 — 1st Place & Best Product Pitch',
    issuer: 'School of Information Technology, Thames International College (Thames InnoWave)',
    date: 'August 21–22, 2025',
    category: 'Innovation & Hackathons',
    summary:
      'Won both Best Overall Solution (1st Place) and Best Product Pitch as Team Green Stack for designing, building, and pitching GreenTrack.',
    image: '/assets/achievements/hack4sustainability-team.jpg',
    secondaryImages: [
      { src: '/assets/achievements/hack4sustainability-winner.jpg', caption: 'Certificate of Achievement — 1st Place (Best Overall Solution)' },
      { src: '/assets/achievements/hack4sustainability-best-pitch.jpg', caption: 'Certificate of Achievement — Best Product Pitch' },
      { src: '/assets/achievements/hack4sustainability-presenting.jpg', caption: 'Presenting GreenTrack at Thames School of Information Technology' },
    ],
    featured: true,
  },
  {
    id: 'directors-merit',
    title: "Director's Merit Award (5 Consecutive Semesters)",
    issuer: 'Thames International College — BIM Program',
    date: '2023 – 2025 (Semesters 1–5)',
    category: 'Academic',
    summary:
      'Recognized across five consecutive semesters (BIM Semesters 1 through 5) for consistent scholastic distinction in Business Information Management.',
    image: '/assets/achievements/directors-merit-sem5.jpg',
    secondaryImages: [
      { src: '/assets/achievements/directors-merit-sem1.jpg', caption: "Director's Merit Award — BIM First Semester (Nov 2023)" },
    ],
    featured: true,
  },
  {
    id: 'hult-prize-runner-up',
    title: 'Hult Prize On-Campus Competition — 1st Runner-Up',
    issuer: 'Hult Prize at Thames International College',
    date: 'February 25, 2026',
    category: 'Innovation & Hackathons',
    summary:
      'Secured 1st Runner-Up with medal and distinction pitching GreenTrack as a scalable sustainability impact venture to the judging panel.',
    image: '/assets/achievements/hult-prize-runner-up.jpg',
    secondaryImages: [
      { src: '/assets/experience/hult-dashboard-demo.jpg', caption: 'Live GreenTrack demonstration before the Thames Hult Prize judges' },
      { src: '/assets/achievements/hult-prize-trophy.jpg', caption: 'Thames International College × Hult Prize Token of Love Trophy' },
    ],
    featured: true,
  },
  {
    id: 'student-council-hult-leadership',
    title: 'Student Council Treasurer & Hult Prize Organizing Committee',
    issuer: 'Thames International College',
    date: '2024 – 2025',
    category: 'Leadership',
    summary:
      'Served as Student Council Treasurer managing student budgets and transparency, and as an Organizing Committee Member for the Hult Prize 2024–2025 OnCampus Program.',
    image: '/assets/leadership/hult-podium-speech.jpg',
    secondaryImages: [
      { src: '/assets/leadership/hult-organizing-committee.jpg', caption: 'Hult Prize 2024–2025 OnCampus Organizing Committee Certificate' },
    ],
    featured: true,
  },
  {
    id: 'head-sports-captain',
    title: 'Head Sports Captain — Letter of Appreciation',
    issuer: 'Kathmandu BernHardt Secondary School & College',
    date: '2078 – 2079 B.S.',
    category: 'Leadership',
    summary:
      'Elected as school appointee in the post of Head Sports Captain, demonstrating team leadership and coordinating multiple campus athletic programs.',
    image: '/assets/leadership/sports-captain-appreciation.jpg',
    secondaryImages: [
      { src: '/assets/achievements/token-of-love-radiant.jpg', caption: 'Radiant Public Boarding School — Token of Love (SEE Batch 2076)' },
    ],
  },
  {
    id: 'athletics-basketball',
    title: 'Basketball Top Scorer & Multi-Time Champion',
    issuer: 'Games of Thames & Inter-School Valley Tournaments',
    date: '2018 – 2025',
    category: 'Athletics',
    summary:
      'Top Scorer Trophy in the Games of Thames Basketball Tournament, multi-time inter-school basketball champion (7th & 8th Excelsior Cup, New Vision Valley Wide), plus 20+ medals across basketball, volleyball, relay race, and athletics.',
    image: '/assets/achievements/basketball-top-scorer.jpg',
    secondaryImages: [
      { src: '/assets/achievements/athletic-medals.jpg', caption: 'Collection of competitive tournament medals across basketball and athletics' },
      { src: '/assets/achievements/basketball-runner-trophy.jpg', caption: 'Basketball tournament runner-up trophy' },
    ],
  },
];

export const RESEARCH_SHOWCASE = {
  title:
    'Design and Empirical Evaluation of GreenTrack: Assessing Usability, User Engagement, and Perceived Usefulness of a Gamified Carbon Footprint Tracking System',
  author: 'Bishant Prasad Bidari',
  area: 'Sustainable Human–Computer Interaction (HCI) · Persuasive Technology · SDG 13 Climate Action',
  manuscriptStatus: 'Manuscript Completed — Submission / Under Review (Not Yet Published)',
  conferenceNote:
    'Conference presentation details will be added here once formally confirmed. This manuscript is accurately presented as pre-publication research, not an accepted or published journal article.',
  pdfPath: '/assets/research/GreenTrack_Journal_Final.pdf',
  architectureImage: '/assets/research/greentrack-architecture.jpg',
  resultsChartImage: '/assets/research/greentrack-results-chart.jpg',
  abstract:
    'Household and individual behaviors across transportation, dietary choices, and domestic energy consumption account for a substantial share of global greenhouse gas emissions, yet individuals frequently lack accessible, engaging tools to translate routine daily actions into interpretable carbon impacts. This paper extends the system-design contribution of GreenTrack—a gamified, web-based personal carbon footprint tracking system built on Flask, MySQL, and Chart.js—into an exploratory, cross-sectional, mixed-methods empirical evaluation with N = 32 verified first-time users collected across three sessions (21 August 2025, 22 August 2025, and 25 February 2026). Quantitative analysis of 19 five-point Likert-scale items and inductive thematic coding of 128 open-ended entries reveal strongly positive first-impression ratings for calculator reliability (M = 4.88), dashboard clarity (M = 4.84), and environmental awareness (M = 4.70), alongside actionable HCI friction points around carbon-marketplace mental models (M = 3.47), feature organization (M = 3.69), backend calculation transparency (37.5%), and mobile accessibility (75.0%).',
  methodology: [
    'Exploratory cross-sectional mixed-methods single-session evaluation (explicitly distinguishing initial perceptions from unmeasured longitudinal habit formation).',
    'N = 32 verified 100% first-time users across three documented sessions (Aug 21, 2025; Aug 22, 2025; Feb 25, 2026) with zero missing responses.',
    '19 five-point Likert items across four conceptual dimensions (Usability, Engagement & Intention, Usefulness & Awareness, Carbon Marketplace) with Cronbach’s α reliability analysis.',
    'Inductive thematic analysis across 4 open-ended prompts (128 qualitative text entries) triangulated directly against quantitative outliers.',
  ],
  dimensions: [
    { label: 'Usefulness & Environmental Awareness', mean: 4.70, sd: 0.34, alpha: '0.67', note: 'Highest-rated dimension (Q10–Q14)' },
    { label: 'Usability & Interface Experience', mean: 4.53, sd: 0.35, alpha: '0.76', note: 'Calculator reliability M = 4.88, Dashboard clarity M = 4.84' },
    { label: 'Engagement & Usage Intention', mean: 4.42, sd: 0.56, alpha: '0.47', note: '93.8% motivated by gamification vs. moderate regular-use intent' },
    { label: 'Carbon Marketplace Perceptions', mean: 4.29, sd: 0.40, alpha: '0.61', note: 'High perceived value (4.66) vs. comprehension gap (Q17: 3.47)' },
  ],
  keyFindings: [
    {
      title: 'Value–Comprehension Dissociation',
      detail: '65.6% valued the integrated carbon marketplace, yet 68.8% expressed confusion over credit mechanics or buying vs. selling flows.',
    },
    {
      title: 'Mobile-First Demand (75.0%)',
      detail: 'Three in four respondents identified a dedicated mobile app or installable PWA as essential for habitual daily carbon tracking.',
    },
    {
      title: 'White-Box Eco-Feedback (37.5%)',
      detail: 'Users praised visual charts (65.6%) while requesting transparent emission-factor breakdowns explaining how CO₂ figures are computed.',
    },
    {
      title: 'Five Concrete HCI Refinements',
      detail: 'Proposes progressive-disclosure offset tooltips, inspectable emission formulas, PWA reminders, task-grouped IA, and opt-in social leaderboards.',
    },
  ],
  keywords: [
    'Sustainable HCI',
    'Carbon Footprint',
    'Gamification',
    'Eco-Feedback',
    'Empirical Evaluation',
    'SDG 13',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nutanix-ncp-mci',
    title: 'Nutanix Certified Professional – Multicloud Infrastructure 7 (NCP-MCI 7)',
    shortName: 'NCP-MCI 7',
    issuer: 'Nutanix',
    date: 'November 2026',
    category: 'Cloud & Infrastructure',
    status: 'Verified Credential',
    image: '/assets/certificates/nutanix-ncp-mci-7.jpg',
    summary:
      'Validates practical skills in deploying, administering, and troubleshooting Nutanix AOS multicloud infrastructure, Prism management, storage, networking, and VM lifecycle operations.',
  },
  {
    id: 'nutanix-nca-7',
    title: 'Nutanix Certified Associate 7 (NCA 7)',
    shortName: 'NCA 7',
    issuer: 'Nutanix',
    date: 'September 2026',
    category: 'Cloud & Infrastructure',
    status: 'Verified Credential',
    image: '/assets/certificates/nutanix-nca-7.jpg',
    summary:
      'Certifies foundational fluency in hyperconverged infrastructure concepts, cluster monitoring, Prism UI workflows, and enterprise multicloud architecture.',
  },
  {
    id: 'google-it-support',
    title: 'Google IT Support Professional Certificate',
    shortName: 'Google IT Support',
    issuer: 'Google via Coursera',
    date: 'March 2024',
    category: 'Cloud & Infrastructure',
    status: 'Verified Credential',
    image: '/assets/certificates/google-it-support.jpg',
    verifyUrl: 'https://coursera.org/verify/professional-cert/ZLXV2Q9TKM3T',
    summary:
      'Five-course professional credential covering Technical Support Fundamentals, Computer Networking, Operating Systems, System Administration & IT Infrastructure Services, and IT Security.',
  },
  {
    id: 'google-project-management',
    title: 'Google Project Management Certificate',
    shortName: 'Google Project Mgmt',
    issuer: 'Google via Coursera',
    date: 'Verified Credential',
    category: 'Project Management',
    status: 'Verified Credential',
    summary:
      'Comprehensive training across traditional and Agile project lifecycles, stakeholder communication, risk management, budgeting, Scrum ceremonies, and project execution documentation.',
  },
  {
    id: 'duke-java-honors',
    title: 'Java Programming: Solving Problems with Software (With Honors)',
    shortName: 'Duke Java Honors',
    issuer: 'Duke University via Coursera',
    date: 'August 2023',
    category: 'Software & Systems',
    status: 'Verified Credential',
    image: '/assets/certificates/duke-java-honors.jpg',
    verifyUrl: 'https://coursera.org/verify/YE445TPV4AYE',
    summary:
      'Completed with Honors—focused on algorithmic problem solving, CSV/data processing, structured Java classes, testing, and clean software engineering principles.',
  },
  {
    id: 'skill-lab-pm',
    title: 'Project Management Virtual Training — Agile, Scrum & Kanban',
    shortName: 'Agile · Scrum · Kanban',
    issuer: 'Skill Lab',
    date: 'August 2026',
    category: 'Project Management',
    status: 'Completed Training',
    image: '/assets/certificates/skill-lab-project-management.jpg',
    summary:
      'Intensive 3-day virtual training covering Project Management Lifecycle stages, Scrum roles and ceremonies, Kanban board workflows, and an agile delivery mindset.',
  },
  {
    id: 'cloud-devops-bootcamp',
    title: 'Cloud & DevOps Engineering Bootcamp (24 Hours)',
    shortName: 'Cloud & DevOps Bootcamp',
    issuer: 'Thames International College / Chronosync Labs',
    date: 'February 2026',
    category: 'Cloud & Infrastructure',
    status: 'Completed Training',
    image: '/assets/certificates/cloud-devops-bootcamp.jpg',
    summary:
      '24-hour intensive hands-on bootcamp under the Advance Information Technology Program (AITP) covering cloud deployment workflows, Linux operations, and modern DevOps tooling.',
  },
  {
    id: 'leapfrog-60-days',
    title: '#60DaysOfLearning2024 Challenge',
    shortName: '60 Days of Learning',
    issuer: 'Leapfrog Technology Inc.',
    date: '2024',
    category: 'Software & Systems',
    status: 'Completed Training',
    image: '/assets/certificates/leapfrog-60-days-learning.jpg',
    summary:
      'Completed 60 consecutive days of disciplined technical learning, public consistency, and continuous skill growth through the Leapfrog Student Partnership Program.',
  },
  {
    id: 'aws-saa-in-prep',
    title: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    shortName: 'AWS SAA (In Prep)',
    issuer: 'Amazon Web Services · via Adex International / Tekbay Academy',
    date: 'In Preparation — Ongoing',
    category: 'In Preparation',
    status: 'In Preparation',
    summary:
      'Currently preparing through an ongoing AWS Cloud Engineering apprenticeship. Explicitly listed as in progress — this credential has not yet been earned.',
  },
];

export const COLLABORATION_CATEGORIES = [
  {
    id: 'career',
    title: 'Career Opportunities',
    subject: 'Career Opportunity — Cloud / IT Infrastructure / Technology Management',
    description:
      'Open to full-time roles, graduate tracks, and cloud/infrastructure engineering opportunities where technical systems meet business delivery.',
  },
  {
    id: 'consulting',
    title: 'Technology & Consulting',
    subject: 'Technology & Digital Strategy Conversation',
    description:
      'Advising growing teams on practical web architecture, cloud migration fundamentals, workflow tooling, and digital presence strategy.',
  },
  {
    id: 'freelance',
    title: 'Freelance Projects',
    subject: 'Freelance Project Inquiry',
    description:
      'Collaborating selectively on modern web builds, product prototypes, and structured digital launches with clear scope and timelines.',
  },
  {
    id: 'research',
    title: 'Research & Collaboration',
    subject: 'Research Collaboration — Sustainable HCI / Cloud Systems',
    description:
      'Partnering with academics, mentors, and builders on sustainability technology, empirical HCI studies, and student innovation programs.',
  },
] as const;
