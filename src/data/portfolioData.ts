export interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  status: 'In Development' | 'Completed';
  featuredOrder: number;
  summary: string;
  overview: string;
  contribution: string;
  role: string;
  highlights: string[];
  stack: string[];
  stackGroups?: StackGroup[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface TimelineEntry {
  id: string;
  type: 'internship' | 'education' | 'certification' | 'workshop' | 'conference';
  title: string;
  organization: string;
  period: string;
  badge: string;
  summary: string;
  details: string[];
  fileUrl?: string;
}

export const profile = {
  monogram: 'NK',
  name: 'V. Nantha Krishna',
  headline: 'IT Undergraduate | Aspiring Full-Stack Developer | AI Enthusiast | Aspiring Data Analyst',
  headlineRoles: [
    'IT Undergraduate',
    'Aspiring Full-Stack Developer',
    'AI Enthusiast',
    'Aspiring Data Analyst',
  ],
  introduction:
    'Information Technology undergraduate with practical experience developing and deploying websites, and foundational knowledge of machine learning and data analytics. I’m working toward building useful, user-focused software solutions.',
  aboutParagraphs: [
    'I am a B.Tech Information Technology undergraduate at Jeppiaar Institute of Technology (2024–2028) with a CGPA of 8.45/10. As an aspiring full-stack developer and data analyst, I focus on strengthening my fundamentals across web engineering, Python, machine learning, and database systems.',
    'I enjoy turning coursework and curiosity into practical, user-focused projects—ranging from full-stack web platforms and predictive ML tools to personal AI and computer vision experiments. I am actively seeking opportunities to learn from experienced teams, contribute thoughtfully, and grow as a software engineer.',
  ],
  careerGoals: [
    'Strengthen full-stack engineering fundamentals across React, Node.js, FastAPI, and cloud-hosted databases.',
    'Deepen practical skills in machine learning, data preprocessing, and analytics dashboards.',
    'Contribute to real-world software teams through internships and collaborative engineering projects.',
    'Ship clean, accessible, user-focused applications with reliable deployment pipelines.',
  ],
  location: 'Chennai, Tamil Nadu, India',
  email: 'nanthakrishna0807@gmail.com',
  emailHref: 'mailto:nanthakrishna0807@gmail.com',
  githubUrl: 'https://github.com/nanthakrishna0807',
  githubHandle: 'github.com/nanthakrishna0807',
  linkedinUrl: 'https://www.linkedin.com/in/nantha-krishna-v-b31760328',
  linkedinLabel: 'linkedin.com/in/nantha-krishna-v',
  /**
   * Resume download configuration.
   * Currently serves the uploaded DOCX file. To switch to PDF:
   * 1. Place your PDF at `public/resume/V_Nantha_Krishna_Resume.pdf`
   * 2. Update `url`, `filename`, and `formatLabel` below.
   */
  resume: {
    url: '/resume/V_Nantha_Krishna_Resume.docx',
    filename: 'V_Nantha_Krishna_Resume.docx',
    formatLabel: 'DOCX',
  },
  languages: ['English', 'Tamil', 'Telugu'],
  softSkills: ['Problem Solving', 'Design Thinking', 'Teamwork', 'Time Management', 'Adaptability'],
  quickStats: [
    { label: 'Degree', value: 'B.Tech IT (2024–2028)' },
    { label: 'CGPA', value: '8.45 / 10' },
    { label: 'Location', value: 'Chennai, India' },
    { label: 'Focus', value: 'Web, AI & Analytics' },
  ],
};

export const navItems: NavItem[] = [
  { to: '/', label: 'Welcome', end: true },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    skills: ['Java', 'Python', 'JavaScript', 'C'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MongoDB Atlas', 'Firebase', 'Supabase'],
  },
  {
    id: 'ai-analytics',
    label: 'AI & Analytics',
    skills: [
      'Machine Learning',
      'Data Preprocessing',
      'Model Evaluation',
      'Simple Linear Regression',
      'Multiple Linear Regression',
      'Power BI',
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Netlify', 'Render'],
  },
];

export const skillMatchAliases: Record<string, string[]> = {
  'mongodb atlas': ['mongodb atlas', 'mongodb'],
  'machine learning': ['machine learning'],
  'react.js': ['react.js', 'react'],
  'html5': ['html5', 'html'],
  'css3': ['css3', 'css'],
};

/**
 * Projects are ordered strictly as requested.
 * Do not invent URLs, screenshots, or unverified metrics.
 */
export const projects: ProjectItem[] = [
  {
    id: 'cricconnect',
    slug: 'cricconnect',
    title: 'CricConnect',
    shortTitle: 'CricConnect',
    status: 'In Development',
    featuredOrder: 1,
    summary:
      'A cricket scoring application currently in development, built to streamline match tracking and score updates.',
    overview:
      'CricConnect is an ongoing cricket scoring application project. It focuses on providing a clean, structured workflow for tracking matches and updating scores as development progresses.',
    contribution:
      'Project currently in active development. Detailed contribution notes will be shared as milestones are completed.',
    role: 'Developer (In Progress)',
    highlights: [],
    stack: ['Python', 'FastAPI', 'JavaScript', 'React', 'Vite', 'HTML', 'CSS'],
    stackGroups: [
      { label: 'Backend', items: ['Python', 'FastAPI'] },
      { label: 'Frontend', items: ['JavaScript', 'React', 'Vite'] },
      { label: 'Markup & Styling', items: ['HTML', 'CSS'] },
    ],
  },
  {
    id: 'scorp',
    slug: 'scorp',
    title: 'SCORP — Smart Cognitive Operations and Response Platform',
    shortTitle: 'SCORP',
    status: 'In Development',
    featuredOrder: 2,
    summary:
      'A personal AI assistant project for my laptop, focused on smart operations and responsive command workflows.',
    overview:
      'SCORP (Smart Cognitive Operations and Response Platform) is a personal AI assistant project designed for laptop workflows. It is currently in development as I refine supported commands and core implementation details.',
    contribution:
      'Creator and developer of the personal AI assistant project. Additional command documentation and implementation details are being developed.',
    role: 'Creator & Developer',
    highlights: [],
    stack: ['Python', 'HTML', 'CSS', 'Vite', 'GMM', 'Ollama'],
    stackGroups: [
      { label: 'Backend', items: ['Python'] },
      { label: 'Frontend', items: ['HTML', 'CSS', 'Vite'] },
      { label: 'AI Model', items: ['Gaussian Mixture Model (GMM), 3+ components'] },
      { label: 'Local Language Model Runtime', items: ['Ollama'] },
    ],
  },
  {
    id: 'human-recognition',
    slug: 'human-recognition-facial-expression',
    title: 'Human Recognition & Facial Expression System',
    shortTitle: 'Facial Expression System',
    status: 'In Development',
    featuredOrder: 3,
    summary:
      'A computer vision project focused on human recognition and facial expression analysis.',
    overview:
      'A computer vision project exploring human recognition and facial expression analysis. Currently in development while refining the underlying model, dataset workflow, and evaluation pipeline.',
    contribution:
      'Developer working on human recognition and facial expression analysis workflows. Final evaluation results will be added when complete.',
    role: 'Developer',
    highlights: [],
    stack: ['Python', 'JavaScript', 'FaceNet', 'MTCNN', 'CNN', 'OpenCV', 'TensorFlow', 'Keras', 'NumPy', 'FER-2013'],
    stackGroups: [
      { label: 'Programming Languages', items: ['Python', 'JavaScript'] },
      { label: 'Markup & Styling', items: ['HTML', 'CSS'] },
      { label: 'AI Models', items: ['FaceNet', 'MTCNN', 'CNN'] },
      { label: 'Libraries', items: ['OpenCV', 'TensorFlow', 'Keras', 'NumPy'] },
      { label: 'Dataset', items: ['FER-2013'] },
      { label: 'Domains', items: ['Artificial Intelligence', 'Deep Learning', 'Computer Vision'] },
    ],
  },
  {
    id: 'ideabridge',
    slug: 'ideabridge',
    title: 'IdeaBridge',
    shortTitle: 'IdeaBridge',
    status: 'Completed',
    featuredOrder: 4,
    summary:
      'A full-stack idea sharing platform connecting student entrepreneurs, developers, and investors with JWT auth, role-based access control, CRUD workflows, and responsive dashboards.',
    overview:
      'IdeaBridge is a full-stack web platform built to connect student entrepreneurs, developers, and investors. It supports authenticated idea sharing, structured role-based access control, full CRUD operations, and responsive dashboards across desktop and mobile.',
    contribution:
      'Developed the platform connecting student entrepreneurs, developers, and investors. Implemented JWT authentication, role-based access control, CRUD operations, and responsive dashboards.',
    role: 'Full-Stack Developer',
    highlights: [
      'Connects student entrepreneurs, developers, and investors',
      'JWT authentication and role-based access control',
      'Full CRUD operations for managing ideas and workflows',
      'Responsive dashboards for desktop and mobile users',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Supabase', 'JWT'],
    liveUrl: 'https://idea-bridge-final.vercel.app/',
  },
  {
    id: 'loan-predictor',
    slug: 'loan-predictor',
    title: 'Loan Predictor Application',
    shortTitle: 'Loan Predictor',
    status: 'Completed',
    featuredOrder: 5,
    summary:
      'A machine-learning application that estimates loan eligibility from user-provided inputs, integrating predictive models with a responsive web interface.',
    overview:
      'Loan Predictor is a full-stack machine learning application that estimates loan eligibility from user-provided inputs. It bridges predictive modeling in Python and FastAPI with a responsive React.js web interface.',
    contribution:
      'Developed the machine-learning-based application to estimate loan eligibility from user inputs and integrated predictive models with a responsive web interface to present results clearly.',
    role: 'Full-Stack & ML Developer',
    highlights: [
      'Estimates loan eligibility from user-provided inputs',
      'Integrates predictive ML models with a responsive web UI',
      'Presented at an International Conference on Loan Predictor Using Machine Learning',
    ],
    stack: ['React.js', 'Python', 'Machine Learning', 'FastAPI', 'MongoDB'],
    liveUrl: 'https://loan-predictor-using-aiml.vercel.app/',
  },
];

export const educationEntries: TimelineEntry[] = [
  {
    id: 'btech-it',
    type: 'education',
    title: 'B.Tech — Information Technology',
    organization: 'Jeppiaar Institute of Technology',
    period: '2024 – 2028',
    badge: 'CGPA: 8.45/10',
    summary:
      'Undergraduate degree focused on software engineering, databases, web technologies, and machine learning fundamentals.',
    details: [
      'Current cumulative GPA: 8.45 / 10.',
      'Building practical full-stack web projects alongside AI and data analytics coursework.',
      'Actively participating in technical workshops, certifications, and conference presentations.',
    ],
  },
  {
    id: 'hsc',
    type: 'education',
    title: 'Higher Secondary Certificate (HSC)',
    organization: 'Velammal Matriculation Higher Secondary School',
    period: '2024',
    badge: '85%',
    summary: 'Completed higher secondary education with 85%.',
    details: ['Graduated in 2024 from Velammal Matriculation Higher Secondary School with 85% aggregate.'],
  },
  {
    id: 'sslc',
    type: 'education',
    title: 'Secondary School Leaving Certificate (SSLC)',
    organization: 'Velammal Matriculation Higher Secondary School',
    period: '2022',
    badge: '75.6%',
    summary: 'Completed secondary school education with 75.6%.',
    details: ['Graduated in 2022 from Velammal Matriculation Higher Secondary School with 75.6% aggregate.'],
  },
];

export const experienceEntries: TimelineEntry[] = [
  {
    id: 'nexilla-intern',
    type: 'internship',
    title: 'AI/ML Intern',
    organization: 'Nexilla Technologies',
    period: 'December 2025 – January 2026',
    badge: 'Internship',
    summary:
      'Gained practical experience in supervised machine learning, data preprocessing, model evaluation, and AI automation fundamentals.',
    details: [
      'Worked hands-on with Simple Linear Regression (SLR) and Multiple Linear Regression (MLR).',
      'Practiced supervised learning workflows including data preprocessing and model evaluation.',
      'Explored AI automation fundamentals and applied concepts to structured tasks.',
    ],
  },
  {
    id: 'novitech-da',
    type: 'certification',
    title: 'Master Class in Data Analytics',
    organization: 'NoviTech R&D Pvt. Ltd.',
    period: 'Certification',
    badge: 'Certification',
    summary: 'Completed Master Class in Data Analytics covering analytical workflows and practical fundamentals.',
    details: [],
    fileUrl: '/certificates/novitech-data-analytics.webp',
  },
  {
    id: 'imarticus-powerbi',
    type: 'workshop',
    title: 'Power BI for Data Analytics Workshop',
    organization: 'Imarticus Learning',
    period: 'Workshop',
    badge: 'Workshop',
    summary: 'Hands-on workshop exploring Power BI for data visualization and analytics reporting.',
    details: ['Focused on turning structured datasets into clear visual dashboards and insights.'],
  },
  {
    id: 'intl-conf-loan',
    type: 'conference',
    title: 'International Conference Project Presentation — Loan Predictor Using Machine Learning',
    organization: 'International Conference',
    period: 'Achievement',
    badge: 'Conference',
    summary: 'Presented the Loan Predictor machine learning project at an international conference.',
    details: ['Demonstrated how predictive modeling integrates with a responsive web interface to estimate loan eligibility.'],
  },
  {
    id: 'intl-conf-nxtgen',
    type: 'conference',
    title: 'International Conference — NXT-Gen Lync & Skill Lync AI',
    organization: 'NXT-Gen Lync & Skill Lync AI',
    period: 'Achievement',
    badge: 'Conference',
    summary: 'Participated in the NXT-Gen Lync & Skill Lync AI international conference.',
    details: ['Engaged with sessions focused on emerging AI tools, workflows, and engineering applications.'],
  },
  {
    id: 'independent-creator',
    type: 'internship',
    title: 'Independent Content Creator',
    organization: 'Two Social Media Channels',
    period: 'November 8, 2026 – Present',
    badge: 'Content Creation',
    summary:
      'Run two social media channels, creating and editing short-form videos on mobile and laptop.',
    details: [
      'Develop content ideas, assemble clips, and prepare videos for publishing.',
      'Editing tools: DaVinci Resolve and CapCut.',
    ],
    fileUrl: '',
  },
];
