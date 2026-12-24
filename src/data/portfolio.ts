import {
  Profile,
  Capability,
  SkillCategory,
  EducationItem,
  ExperienceItem,
  Project,
  GitHubRepo,
  NavLink,
} from '@/types/portfolio';

export const profile: Profile = {
  name: 'Sumanth R K',
  initials: 'SRK',
  title: 'Cloud, DevOps & Software Developer',
  badge: 'SEEKING FULL-TIME ROLES',
  headline: 'Designing production-grade AWS cloud architectures and scalable web apps.',
  summary:
    'Computer Science Engineering student with hands-on experience designing and deploying production-grade AWS cloud architectures, serverless applications, and containerized microservices. Delivered 4 cloud projects covering multi-region serverless systems, Kubernetes orchestration, secure multi-tier VPCs, and REST APIs. Completed internships as Junior Software Intern and Frontend Development Intern (React.js, React Native). Seeking a full-time Cloud Engineer, DevOps Engineer, or Software Developer role.',
  bioParagraphs: [
    'Computer Science Engineering student with hands-on experience designing and deploying production-grade AWS cloud architectures, serverless applications, and containerized microservices.',
    'Delivered 4 cloud projects covering multi-region serverless systems, Kubernetes orchestration, secure multi-tier VPCs, and REST APIs.',
    'Completed internships as Junior Software Intern at CodeOrigin.AI Private Limited and Frontend Development Intern at MetaQode Technologies Pvt. Ltd. (React.js, React Native). Seeking a full-time Cloud Engineer, DevOps Engineer, or Software Developer role.',
  ],
  location: 'Chitradurga, Karnataka, India',
  coordinates: '14.2251° N / 76.3980° E',
  email: 'sumanthrk512@gmail.com',
  phone: '+91-7975672123',
  github: 'sumanthrk00',
  githubUrl: 'https://github.com/sumanthrk00',
  linkedinUrl: 'https://linkedin.com/in/sumanth-r-k',
  available: true,
  resumeFileName: 'Sumanth_RK_CV.pdf',
  resumeUrl: '/Sumanth_RK_CV.pdf',
  infoPanel: {
    location: 'Chitradurga, Karnataka, India',
    role: 'Cloud Engineer / DevOps Engineer / Software Developer',
    availability: 'Seeking Full-time Roles',
    primaryInterests: 'AWS Cloud, Serverless, Containers & Web/Mobile',
    specialization: 'AWS, Docker, Kubernetes, Python, JavaScript, React.js, React Native',
  },
};

export const capabilities: Capability[] = [
  {
    id: 'cloud-aws',
    number: '01',
    title: 'Cloud Architecture (AWS)',
    description:
      'Designing secure multi-tier VPCs, CloudFront CDNs, load balancers, and least-privilege IAM topologies.',
    iconName: 'Cloud',
    technologies: ['EC2', 'VPC', 'NAT Gateway', 'ALB', 'CloudFront', 'Route 53', 'IAM'],
  },
  {
    id: 'serverless-backend',
    number: '02',
    title: 'Serverless & Backend',
    description:
      'Building scalable REST APIs and dashboards with AWS Lambda, API Gateway, DynamoDB, and Cognito.',
    iconName: 'Server',
    technologies: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'Python'],
  },
  {
    id: 'devops-containers',
    number: '03',
    title: 'DevOps & Containers',
    description:
      'Containerizing and orchestrating microservices using Docker, Docker Compose, Kubernetes (Minikube), NGINX, and Linux.',
    iconName: 'Layers',
    technologies: ['Docker', 'Kubernetes (Minikube)', 'NGINX', 'Apache', 'Linux', 'Git'],
  },
  {
    id: 'web-mobile',
    number: '04',
    title: 'Web & Mobile Development',
    description:
      'Developing responsive websites with React.js and cross-platform Android & iOS apps with React Native.',
    iconName: 'Layout',
    technologies: ['React.js', 'React Native', 'JavaScript', 'HTML', 'CSS'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    number: '01',
    title: 'Languages',
    iconName: 'Code',
    description: 'Core programming languages for scripting, web, and systems.',
    skills: [
      { name: 'Python', tag: 'Language' },
      { name: 'JavaScript', tag: 'Language' },
      { name: 'C', tag: 'Language' },
    ],
  },
  {
    id: 'cloud-aws',
    number: '02',
    title: 'Cloud (AWS)',
    iconName: 'Cloud',
    description: 'AWS compute, serverless, networking, security, and analytics services.',
    skills: [
      { name: 'EC2', tag: 'Compute' },
      { name: 'Lambda', tag: 'Serverless' },
      { name: 'API Gateway', tag: 'API' },
      { name: 'S3', tag: 'Storage' },
      { name: 'DynamoDB', tag: 'NoSQL' },
      { name: 'RDS', tag: 'SQL' },
      { name: 'CloudFront', tag: 'CDN' },
      { name: 'Route 53', tag: 'DNS' },
      { name: 'VPC', tag: 'Network' },
      { name: 'NAT Gateway', tag: 'Network' },
      { name: 'ALB', tag: 'Routing' },
      { name: 'Cognito', tag: 'Auth' },
      { name: 'IAM', tag: 'Security' },
      { name: 'CloudTrail', tag: 'Audit' },
      { name: 'SSM', tag: 'Ops' },
      { name: 'Athena', tag: 'Analytics' },
      { name: 'EFS', tag: 'Storage' },
    ],
  },
  {
    id: 'devops-containers',
    number: '03',
    title: 'DevOps & Containers',
    iconName: 'Wrench',
    description: 'Containerization, orchestration, web servers, and environment tooling.',
    skills: [
      { name: 'Docker', tag: 'Containers' },
      { name: 'Kubernetes (Minikube)', tag: 'Orchestration' },
      { name: 'NGINX', tag: 'Reverse Proxy' },
      { name: 'Apache', tag: 'Web Server' },
      { name: 'Linux', tag: 'OS' },
      { name: 'Git', tag: 'Version Control' },
    ],
  },
  {
    id: 'web-mobile',
    number: '04',
    title: 'Web & Mobile',
    iconName: 'Layout',
    description: 'Responsive web UIs and cross-platform Android & iOS applications.',
    skills: [
      { name: 'React.js', tag: 'Web' },
      { name: 'React Native', tag: 'Mobile' },
      { name: 'HTML', tag: 'Markup' },
      { name: 'CSS', tag: 'Styling' },
    ],
  },
  {
    id: 'databases',
    number: '05',
    title: 'Databases',
    iconName: 'Database',
    description: 'Relational, NoSQL, and object storage services.',
    skills: [
      { name: 'MySQL', tag: 'Relational' },
      { name: 'MariaDB', tag: 'Relational' },
      { name: 'DynamoDB', tag: 'NoSQL' },
      { name: 'RDS', tag: 'Managed SQL' },
      { name: 'S3', tag: 'Object Storage' },
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'degree-be',
    degree: 'B.E. in Computer Science and Engineering',
    field: 'Computer Science and Engineering',
    institution: 'VTU / SJMIT, Chitradurga',
    startYear: 'August 2023',
    endYear: 'Present',
    grade: 'CGPA: 7.3',
    description:
      'Undergraduate program in Computer Science and Engineering at VTU / SJMIT, Chitradurga.',
    highlights: [],
  },
  {
    id: 'degree-xii',
    degree: 'Senior Secondary (Class XII)',
    field: 'Science (PCMB)',
    institution: 'Chitradurga',
    startYear: 'June 2022',
    endYear: 'May 2023',
    grade: 'Percentage: 59.12%',
    description: 'Senior Secondary (Class XII) — Science (PCMB) in Chitradurga.',
    highlights: [],
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'exp-codeorigin',
    role: 'Junior Software Intern',
    company: 'CodeOrigin.AI Private Limited',
    period: 'May 2026 – November 2026',
    type: 'Internship',
    location: 'Chitradurga, Karnataka, India',
    description:
      'Successfully completed a 7-month full-time internship, contributing to software development projects and engineering team workflows.',
    responsibilities: [
      'Successfully completed a 7-month full-time internship, contributing to software development projects and demonstrating strong technical skills, commitment, and willingness to learn.',
      'Collaborated with the engineering team on coding, debugging, and feature implementation while following industry best practices; gained practical exposure to software engineering workflows and version control.',
    ],
    technologies: ['Software Development', 'Debugging', 'Version Control'],
    deliverables: [],
  },
  {
    id: 'exp-metaqode',
    role: 'Frontend Development Intern',
    company: 'MetaQode Technologies Pvt. Ltd.',
    period: 'January 2026 – May 2026',
    type: 'Internship',
    location: 'Chitradurga, Karnataka, India',
    description:
      'Built responsive React.js websites, cross-platform React Native apps, and a reusable UI component library in collaboration with a 4-member design team.',
    responsibilities: [
      'Developed 5+ responsive websites with React.js and 2 cross-platform mobile apps (Android & iOS) using React Native, expanding platform coverage by 100%.',
      'Leveraged AI-assisted development tools to accelerate feature delivery by 30% and reduce reported bugs by 25% while maintaining high code quality.',
      'Designed and implemented a reusable UI component library of 15+ components, cutting new feature development time by 40%.',
      'Collaborated with a 4-member design team to standardize data handling and deliver consistent UI/UX across web and mobile platforms.',
    ],
    technologies: ['React.js', 'React Native', 'JavaScript', 'HTML', 'CSS'],
    deliverables: [
      '5+ responsive websites and 2 cross-platform mobile apps (Android & iOS)',
      'Reusable UI component library of 15+ components',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'orbyntra-ai-studio',
    title: 'Orbyntra — AI Chart, Image & Video Studio',
    category: 'AI & Data Visualization',
    tagline: 'A multimodal creative workspace with live and demo modes',
    description:
      'Built a self-contained AI workspace where users can ask questions, create interactive charts from prompts or spreadsheets, generate and edit images, and create short videos. Each feature works in a zero-key demo mode and can connect to live AI providers with optional API keys.',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts', 'AI', 'CSV / Excel'],
    highlights: [
      'Created interactive bar, line, area, pie, and scatter charts from natural language prompts or CSV and Excel uploads, with editable data and PNG, SVG, and CSV exports.',
      'Built image generation and editing tools with a before/after comparison slider, plus a video studio with playable WebM export.',
      'Added automatic multi-provider AI routing and local demo-mode fallbacks so the app runs without paid API keys.',
    ],
    repoUrl: 'https://github.com/sumanthrk00/Live-Chart-',
    liveUrl: 'https://live-chart-theta.vercel.app',
    accent: 'from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20',
    featured: false,
  },
  {
    id: 'multi-region-dashboard',
    title: 'Multi-Region Serverless Data Dashboard',
    category: 'Cloud & Serverless',
    tagline: 'Globally distributed dashboard on AWS',
    description:
      'Built a globally distributed dashboard with AWS Lambda and Amazon Cognito supporting secure authentication for 100+ concurrent users, configured with Amazon CloudFront CDN and multi-region S3 replication.',
    tags: ['AWS Lambda', 'Amazon Cognito', 'CloudFront', 'S3', 'VPC'],
    highlights: [
      'Built a globally distributed dashboard with AWS Lambda and Amazon Cognito supporting secure authentication for 100+ concurrent users.',
      'Configured Amazon CloudFront CDN with multi-region S3 replication, reducing content latency by 40% and achieving 99.9% data availability.',
      'Secured internal microservice communication using VPC peering and proxy routing, eliminating public exposure of 3 backend services.',
    ],
    repoUrl: 'https://github.com/sumanthrk00',
    accent: 'from-cyan-500/20 via-blue-500/20 to-indigo-500/20',
    featured: true,
    metrics: [
      { label: 'Concurrent Users', value: '100+' },
      { label: 'Latency Reduction', value: '40%' },
      { label: 'Data Availability', value: '99.9%' },
    ],
  },
  {
    id: 'student-management-system',
    title: 'Containerized Student Management System',
    category: 'DevOps & Containers',
    tagline: 'Docker Compose & Minikube on AWS EC2',
    description:
      'Containerized 4 backend services with Docker and orchestrated deployments via Docker Compose, and managed Kubernetes workloads on AWS EC2 using Minikube with custom YAML manifests.',
    tags: ['Docker', 'Kubernetes', 'AWS EC2', 'Docker Compose'],
    highlights: [
      'Containerized 4 backend services with Docker and orchestrated deployments via Docker Compose, reducing environment setup time from hours to under 15 minutes.',
      'Managed Kubernetes workloads on AWS EC2 using Minikube with custom YAML manifests for scalable multi-container application deployment.',
    ],
    repoUrl: 'https://github.com/sumanthrk00',
    accent: 'from-emerald-500/20 via-teal-500/20 to-cyan-500/20',
    featured: false,
    metrics: [
      { label: 'Services', value: '4 Containerized' },
      { label: 'Setup Time', value: '< 15 min' },
    ],
  },
  {
    id: 'secure-multi-tier-vpc',
    title: 'Secure Multi-Tier Cloud Network Architecture',
    category: 'Cloud Networking',
    tagline: 'Production-grade multi-tier VPC on AWS',
    description:
      'Architected a production-grade multi-tier VPC with 2 public and 2 private subnets, enforcing least-privilege network access controls with ALB, CloudFront, NAT Gateway, SSM Session Manager, NGINX, Apache, and MariaDB.',
    tags: ['AWS VPC', 'ALB', 'CloudFront', 'NAT Gateway', 'SSM', 'NGINX', 'Apache', 'MariaDB'],
    highlights: [
      'Architected a production-grade multi-tier VPC with 2 public and 2 private subnets, enforcing least-privilege network access controls across all tiers.',
      'Integrated Application Load Balancer, CloudFront, NAT Gateway, and SSM Session Manager for secure, scalable traffic management; deployed NGINX reverse proxy and Apache + MariaDB registration service.',
    ],
    repoUrl: 'https://github.com/sumanthrk00',
    accent: 'from-blue-500/20 via-indigo-500/20 to-purple-500/20',
    featured: false,
    metrics: [
      { label: 'Subnets', value: '2 Public / 2 Private' },
      { label: 'Access Control', value: 'Least-Privilege' },
    ],
  },
  {
    id: 'serverless-rest-api',
    title: 'Serverless REST API',
    category: 'Serverless & Backend',
    tagline: 'API Gateway, Lambda & DynamoDB',
    description:
      'Designed and deployed a fully serverless REST API using AWS API Gateway, Lambda, and DynamoDB, delivering sub-millisecond NoSQL data access with IAM-based security and API throttling.',
    tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'IAM'],
    highlights: [
      'Designed and deployed a fully serverless REST API using AWS API Gateway, Lambda, and DynamoDB, delivering sub-millisecond NoSQL data access with IAM-based security and API throttling.',
    ],
    repoUrl: 'https://github.com/sumanthrk00',
    accent: 'from-purple-500/20 via-pink-500/20 to-rose-500/20',
    featured: false,
    metrics: [
      { label: 'Data Access', value: 'Sub-ms NoSQL' },
      { label: 'Security', value: 'IAM + Throttling' },
    ],
  },
];

export const fallbackRepos: GitHubRepo[] = [
  {
    id: 1,
    name: 'multi-tenant-platform',
    description: 'Scalable multi-tenant cloud platform architecture with AWS VPC, ALB, EC2, and API Gateway.',
    html_url: 'https://github.com/sumanthrk00/multi-tenant-platform',
    stargazers_count: 14,
    forks_count: 5,
    language: 'Java',
    updated_at: new Date().toISOString(),
    topics: ['aws', 'vpc', 'cloud-architecture'],
  },
  {
    id: 2,
    name: 'event-ingestion-pipeline-123',
    description: 'Python real-time data ingestion pipeline with AWS S3 storage partitioning and React analytics.',
    html_url: 'https://github.com/sumanthrk00/event-ingestion-pipeline-123',
    stargazers_count: 11,
    forks_count: 4,
    language: 'Python',
    updated_at: new Date().toISOString(),
    topics: ['python', 'aws-s3', 'react'],
  },
  {
    id: 3,
    name: 'offline-sync-app',
    description: 'Cross-platform mobile application in React Native featuring offline-first data synchronization.',
    html_url: 'https://github.com/sumanthrk00/offline-sync-app',
    stargazers_count: 9,
    forks_count: 3,
    language: 'TypeScript',
    updated_at: new Date().toISOString(),
    topics: ['react-native', 'aws', 'mobile'],
  },
  {
    id: 4,
    name: 'portfolio',
    description: 'Modern developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion.',
    html_url: 'https://github.com/sumanthrk00/portfolio',
    stargazers_count: 7,
    forks_count: 2,
    language: 'TypeScript',
    updated_at: new Date().toISOString(),
    topics: ['react', 'typescript', 'tailwind-css'],
  },
];

export const tickerSkills: string[] = [
  'Python',
  'JavaScript',
  'C',
  'AWS EC2',
  'Lambda',
  'API Gateway',
  'S3',
  'DynamoDB',
  'RDS',
  'CloudFront',
  'Route 53',
  'VPC',
  'NAT Gateway',
  'ALB',
  'Cognito',
  'IAM',
  'CloudTrail',
  'SSM',
  'Athena',
  'EFS',
  'Docker',
  'Kubernetes',
  'NGINX',
  'Apache',
  'Linux',
  'Git',
  'React.js',
  'React Native',
  'MySQL',
  'MariaDB',
];

export const engineeringPrinciples = [
  {
    number: '01',
    title: 'Clean Architecture',
    description:
      'Modular, maintainable codebases structured for long-term scalability, strict type safety, and clear separation of concerns.',
    iconName: 'Layers',
  },
  {
    number: '02',
    title: 'Performance First',
    description:
      'Optimizing rendering cycles, bundling strategies, asset delivery, and database queries for lightning-fast sub-second response times.',
    iconName: 'Cpu',
  },
  {
    number: '03',
    title: 'Security by Design',
    description:
      'Robust authentication workflows, authorization boundaries, input sanitization, and least-privilege IAM configurations.',
    iconName: 'ShieldCheck',
  },
  {
    number: '04',
    title: 'Cloud Native',
    description:
      'Designing containerized microservices and resilient cloud topologies on AWS with high availability and automated failovers.',
    iconName: 'Cloud',
  },
  {
    number: '05',
    title: 'Continuous Learning',
    description:
      'Constantly exploring state-of-the-art web standards, performance primitives, and modern DevOps tooling.',
    iconName: 'BookOpen',
  },
  {
    number: '06',
    title: 'Engineering Rigor',
    description:
      'Writing clear documentation, mentoring peers, driving thorough code reviews, and embracing automated delivery pipelines.',
    iconName: 'Workflow',
  },
];

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about', number: '01' },
  { label: 'Capabilities', href: '#capabilities', number: '02' },
  { label: 'Skills', href: '#skills', number: '03' },
  { label: 'Education', href: '#education', number: '04' },
  { label: 'Journey', href: '#journey', number: '05' },
  { label: 'Projects', href: '#projects', number: '06' },
  { label: 'GitHub', href: '#github', number: '07' },
  { label: 'Contact', href: '#contact', number: '08' },
];
