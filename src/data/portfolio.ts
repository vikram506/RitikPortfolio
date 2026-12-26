export const LINKS = {
  email: 'ritikbohra2@gmail.com',
  phoneDisplay: '+91 6376943405',
  phoneHref: 'tel:+916376943405',
  linkedin: 'https://www.linkedin.com/in/ritik-bohra/',
  linkedinDisplay: 'linkedin.com/in/ritik-bohra',
  github: 'https://github.com/ritikjainbohra14',
  githubDisplay: 'github.com/ritikjainbohra14',
  resume: '/Ritik_Bohra_Resume.pdf',
  resumeFilename: 'Ritik_Bohra_Resume.pdf',
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'impact', label: 'Impact', href: '#impact', index: '01' },
  { id: 'work', label: 'Work', href: '#work', index: '02' },
  { id: 'experience', label: 'Experience', href: '#experience', index: '03' },
  { id: 'skills', label: 'Stack', href: '#skills', index: '04' },
  { id: 'recognition', label: 'Recognition', href: '#recognition', index: '05' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '06' },
];

export type Collaboration = {
  team: string;
  individual: string;
};

export interface CaseStudy {
  id: string;
  number: string;
  kicker: string;
  title: string;
  scope: string;
  period: string;
  abstract: string;
  context: string;
  challenge: string;
  contribution: string;
  approach: string;
  stack: string[];
  outcome: string;
  outcomeNote: string;
  visualCaption: string;
  collaboration?: Collaboration;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'api-performance',
    number: '01',
    kicker: 'API Performance Optimization',
    title: 'From 120 Seconds to Under 2 Seconds',
    scope: 'Backend performance',
    period: 'Dassault Systèmes · Current role',
    abstract:
      'An API working across 1.5 million records took 60–120 seconds to respond. Indexed Oracle queries and batch processing brought the response time to under two seconds.',
    context:
      'An API had to work across 1.5 million records. In-memory scanning pushed response times to 60–120 seconds — far beyond an interactive response.',
    challenge:
      'Cut response time across a 1.5-million-record dataset from 60–120 seconds to under two seconds.',
    contribution:
      'Replaced in-memory scanning with indexed Oracle queries, then introduced batch processing to reduce API response time to under two seconds.',
    approach:
      'Re-architected the data retrieval path: indexed Oracle queries replaced the in-memory scan, and batch processing was introduced into the workflow.',
    stack: ['Java', 'Spring Boot', 'Oracle SQL', 'Spring Data JPA'],
    outcome:
      'API response time moved from 60–120s to under 2s. A separate performance win came from dynamic filtering with Spring Data JPA Specifications, which reduced latency by 93%.',
    outcomeNote:
      'The 93% figure belongs to the dynamic filtering work. It is a separate result from the 60–120s → under 2s API improvement.',
    visualCaption:
      'Conceptual pipeline based on the resume. No proprietary schema or production configuration is shown.',
  },
  {
    id: 'monitoring-platform',
    number: '02',
    kicker: 'Enterprise Monitoring Platform',
    title: 'Building Real-Time Event-Driven Monitoring',
    scope: 'Team platform · Individual contribution',
    period: 'Dassault Systèmes · Current role',
    abstract:
      'A Java 17, Spring Boot and Apache Kafka platform replaced BMC TrueSight, enabling real-time alert processing with secure access across modules.',
    context:
      'The goal was to replace BMC TrueSight with an enterprise monitoring platform capable of real-time alert processing.',
    challenge:
      'Process monitoring events continuously as they arrive, while enforcing secure access across the platform.',
    contribution:
      'Built alert-processing platform capabilities with Java 17, Spring Boot and Apache Kafka. Implemented Spring Security, OAuth 2.0, Okta OIDC and RBAC, and helped resolve a critical JWT vulnerability before production release.',
    approach:
      'Event-driven services and a Kafka pipeline for real-time alert processing. OAuth 2.0 and Okta OIDC for identity, with JWT validation and role-based access control across modules.',
    stack: [
      'Java 17',
      'Spring Boot',
      'Apache Kafka',
      'Spring Security',
      'OAuth 2.0',
      'Okta OIDC',
      'JWT',
      'RBAC',
    ],
    outcome:
      'An enterprise monitoring platform in place of BMC TrueSight, with real-time alert processing and a critical JWT vulnerability closed before release.',
    outcomeNote:
      'This was a team-built platform. The resume does not state throughput or latency figures for it, and it does not define the exact team boundaries.',
    visualCaption:
      'Illustrative event flow. Not a Dassault Systèmes architecture diagram.',
    collaboration: {
      team: 'Enterprise monitoring platform build (team-level).',
      individual:
        'Alert-processing services on Java 17, Spring Boot and Kafka; security implementation; critical JWT vulnerability fix.',
    },
  },
  {
    id: 'service-view',
    number: '03',
    kicker: 'Service View Architecture Migration',
    title: 'A Major Frontend Migration Delivered in One Week',
    scope: 'Single-handed migration',
    period: 'Dassault Systèmes · Current role',
    abstract:
      'A cluttered TypeScript React app took 3–4 months to build and had no common components. Ritik rebuilt it as a clean JavaScript React codebase in one week.',
    context:
      'Service View was a cluttered TypeScript React application built over 3–4 months. It had no common components.',
    challenge:
      'Turn a cluttered, component-less application into a clean JavaScript React codebase — single-handedly, in one week.',
    contribution:
      'Migrated the application single-handedly in one week. Designed the architecture, reusable components, coding standards and AI guardrails.',
    approach:
      'Defined the target architecture first, then built reusable components around it. Added coding standards and AI guardrails to keep the new codebase consistent.',
    stack: ['React.js', 'JavaScript', 'TypeScript (legacy app)', 'AI guardrails'],
    outcome:
      'A clean JavaScript React codebase delivered in one week by one engineer. The original application had been built over 3–4 months.',
    outcomeNote:
      'The 3–4 months refers to how long the original app took to build. The one week refers to the migration. The source does not state the original team size.',
    visualCaption:
      'Illustrative transition path. Step names summarise the resume without inventing implementation details.',
    collaboration: {
      team: 'Service View migration was delivered single-handedly by Ritik.',
      individual:
        'Architecture, reusable components, coding standards and AI guardrails.',
    },
  },
  {
    id: 'ai-automation',
    number: '04',
    kicker: 'Multi-Agent AI Engineering Automation',
    title: 'Automating the Software Development Lifecycle',
    scope: 'Co-developed framework',
    period: 'Dassault Systèmes · Current role',
    abstract:
      'Ritik co-developed a seven-agent AI framework that automates work across the software lifecycle — from requirements to reviewed, tested merge requests.',
    context:
      'A seven-agent AI framework was co-developed to automate stages of the software development lifecycle across four microservice repositories.',
    challenge:
      'Automate multiple engineering stages and connect them to GitLab and Jenkins, while keeping a human approval step in control of changes.',
    contribution:
      'Co-developed the seven-agent framework using Cursor Agents. Automated requirements analysis, implementation, code review and unit testing, plus bug fixes, root cause analysis and test reporting across four microservice repositories. Integrated GitLab and Jenkins via MCP with human-in-the-loop approval controls.',
    approach:
      'Agents handle the stages of the loop; MCP connects the workflow to GitLab and Jenkins; human approval gates changes before merge.',
    stack: [
      'Cursor Agents',
      'MCP',
      'Multi-agent workflows',
      'GitLab',
      'Jenkins',
      'Automated test generation',
      'AI guardrails',
    ],
    outcome:
      'Approximately 80% of merge requests were merged without rework in the AI automation workflow.',
    outcomeNote:
      'Co-developed work. The source names seven agents and the automation scope, but it does not define each agent’s individual boundaries.',
    visualCaption:
      'Illustrative mapping of seven automation capabilities named in the resume. Agent boundaries and exact stage order are not specified in the source.',
    collaboration: {
      team: 'Seven-agent AI framework co-developed using Cursor Agents.',
      individual:
        'Automation across requirements, implementation, review, testing, bug fixes, root cause analysis and test reporting; GitLab and Jenkins integration via MCP; human approval controls.',
    },
  },
  {
    id: 'operations-workflow',
    number: '05',
    kicker: 'Standalone Backend Project',
    title: 'Operations Workflow Engine',
    scope: 'Standalone project',
    period: 'Aug 2025 – Nov 2025',
    abstract:
      'A standalone Spring Boot project with secure REST APIs, JWT authentication, role-based access control and a Dockerized DigitalOcean deployment.',
    context:
      'A standalone project built between August and November 2025, with secure REST APIs for an operations workflow engine.',
    challenge:
      'Deliver authenticated, role-based backend APIs with a portable, containerized deployment.',
    contribution:
      'Built Spring Boot REST APIs with PostgreSQL, JWT authentication and role-based access controls. Containerized the application with Docker and deployed it on DigitalOcean.',
    approach:
      'Spring Boot for the REST layer, PostgreSQL for persistence, JWT and RBAC for access control, Docker for packaging, and DigitalOcean for hosting.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'DigitalOcean', 'JWT', 'RBAC'],
    outcome:
      'An operations workflow backend delivered with authenticated, role-based REST APIs, packaged in Docker and deployed on DigitalOcean.',
    outcomeNote:
      'Standalone project. The resume does not link it to an employer product, and no usage or performance metrics are stated.',
    visualCaption:
      'Conceptual deployment blueprint based on the resume. No third-party topology or configuration is implied.',
  },
];

export interface ExperienceEntry {
  id: string;
  phase: string;
  title: string;
  summary: string;
  tags: string[];
  signal: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: '01',
    phase: 'Performance',
    title: 'API performance re-engineering',
    summary:
      'Replaced in-memory scanning of 1.5 million records with indexed Oracle queries and batch processing, taking API response time from 60–120s to under 2s. Dynamic filtering with Spring Data JPA Specifications reduced latency by 93%.',
    tags: ['Java', 'Spring Boot', 'Oracle SQL', 'Spring Data JPA'],
    signal: '60–120s → <2s',
  },
  {
    id: '02',
    phase: 'Event streams',
    title: 'Enterprise monitoring platform',
    summary:
      'Used Java 17, Spring Boot and Apache Kafka to build an enterprise monitoring platform that replaced BMC TrueSight and enabled real-time alert processing.',
    tags: ['Java 17', 'Spring Boot', 'Apache Kafka'],
    signal: 'Real-time alerts',
  },
  {
    id: '03',
    phase: 'Security',
    title: 'Authentication and vulnerability fix',
    summary:
      'Implemented secure authentication and authorization with Spring Security, OAuth 2.0, Okta OIDC and RBAC. Identified and resolved a critical JWT vulnerability before production release.',
    tags: ['Spring Security', 'OAuth 2.0', 'Okta OIDC', 'JWT', 'RBAC'],
    signal: 'Critical fix',
  },
  {
    id: '04',
    phase: 'Full-stack delivery',
    title: 'On-call scheduling workflows',
    summary:
      'Developed REST APIs and Vue.js interfaces with Twilio integrations, enabling on-call scheduling, automated escalations and notifications.',
    tags: ['REST APIs', 'Vue.js', 'Twilio'],
    signal: 'End-to-end',
  },
  {
    id: '05',
    phase: 'Migration',
    title: 'Service View rebuilt in one week',
    summary:
      'Single-handedly migrated Service View, a cluttered TypeScript React app built over 3–4 months with no common components, to a clean JavaScript React codebase in one week — designing the architecture, reusable components, coding standards and AI guardrails.',
    tags: ['React', 'JavaScript', 'TypeScript', 'AI guardrails'],
    signal: '1 week · solo',
  },
  {
    id: '06',
    phase: 'AI automation',
    title: 'Seven-agent software delivery loop',
    summary:
      'Used Cursor Agents to co-develop a seven-agent AI framework automating requirements analysis, implementation, code review and unit testing. Integrated GitLab and Jenkins via MCP with human-in-the-loop approval, and automated bug fixes, root cause analysis and test reporting across four microservice repositories.',
    tags: ['Cursor Agents', 'MCP', 'GitLab', 'Jenkins', 'AI guardrails'],
    signal: '~80% without rework',
  },
];

export interface SkillGroup {
  id: string;
  code: string;
  label: string;
  tagline: string;
  skills: string[];
  color: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    code: '01',
    label: 'Backend',
    tagline: 'Service foundations, persistence and event streams.',
    skills: [
      'Java 11/17',
      'Spring',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'REST APIs',
      'Microservices',
      'Kafka',
      'WebSocket',
    ],
    color: '#5a97ff',
  },
  {
    id: 'frontend',
    code: '02',
    label: 'Frontend',
    tagline: 'Interfaces for end-to-end feature delivery.',
    skills: ['React.js', 'Vue.js 2 and 3', 'JavaScript'],
    color: '#62f2d0',
  },
  {
    id: 'testing',
    code: '03',
    label: 'Testing',
    tagline: 'Checks from unit scope through integration.',
    skills: ['JUnit', 'Mockito', 'Unit Testing', 'Integration Testing'],
    color: '#8ab8ff',
  },
  {
    id: 'databases',
    code: '04',
    label: 'Databases',
    tagline: 'Relational stores used across backend work.',
    skills: ['Oracle SQL', 'PostgreSQL', 'MySQL'],
    color: '#58d8f5',
  },
  {
    id: 'ai',
    code: '05',
    label: 'AI & Automation',
    tagline: 'Agents and guardrails for the software lifecycle.',
    skills: [
      'Cursor Agents',
      'MCP',
      'Multi-Agent Workflows',
      'Automated Test Generation',
      'AI Guardrails',
    ],
    color: '#8ea6ff',
  },
  {
    id: 'security',
    code: '06',
    label: 'Security',
    tagline: 'Identity, tokens and access boundaries.',
    skills: ['OAuth 2.0', 'Okta OIDC', 'JWT', 'RBAC'],
    color: '#6ff0c8',
  },
  {
    id: 'devops',
    code: '07',
    label: 'DevOps & Tools',
    tagline: 'Build, ship and run the system.',
    skills: [
      'Docker',
      'Jenkins',
      'GitLab',
      'Maven',
      'CI/CD',
      'AWS EC2',
      'S3',
      'Lambda',
      'IAM',
      'DigitalOcean',
    ],
    color: '#72b8ff',
  },
];
