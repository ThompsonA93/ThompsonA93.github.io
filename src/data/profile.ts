export interface SkillDomain {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  tools: { name: string; url: string }[];
}

export interface CourseHighlight {
  name: string;
  term: string;
  type: string;
  enrolled: number;
  rating: string;
  ratingSubtext?: string;
  participationQuote: string;
  highlights: string[];
}

export interface VocationalTrack {
  title: string;
  level: string;
  summary: string;
  topics: string[];
}

export const skillDomains: SkillDomain[] = [
  {
    id: 'systems-admin',
    title: 'System Administration & Security',
    tagline: 'Heterogeneous Infrastructure · Since 2019',
    summary:
      'Maintaining and securing Windows and Linux environments across virtualized and containerized infrastructure since 2019—prioritizing high availability, hardened security protocols, and proactive diagnostics.',
    tools: [
      { name: 'Linux / Bash', url: 'https://www.gnu.org/software/bash/' },
      { name: 'PowerShell', url: 'https://learn.microsoft.com/en-us/powershell/' },
      { name: 'Proxmox VE', url: 'https://www.proxmox.com/en/' },
      { name: 'VMware ESXi', url: 'https://www.vmware.com/' },
      { name: 'Hyper-V', url: 'https://www.microsoft.com/en-us/windows-server/hyper-v' },
      { name: 'Docker', url: 'https://www.docker.com/' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Software Development',
    tagline: 'End-to-End Application Architecture',
    summary:
      'Designing maintainable full-stack applications from relational and distributed data models to business logic and modern web interfaces across typed languages.',
    tools: [
      { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
      { name: 'Java', url: 'https://www.java.com/en/' },
      { name: 'Kotlin', url: 'https://kotlinlang.org/' },
      { name: 'Python', url: 'https://www.python.org/' },
      { name: 'Solidity', url: 'https://soliditylang.org/' },
    ],
  },
  {
    id: 'distributed-data',
    title: 'Data Storage & Processing Networks',
    tagline: 'High-Throughput Storage & Stream Processing',
    summary:
      'Architecting relational and distributed storage systems for high-volume querying, fault tolerance, and low-latency stream processing.',
    tools: [
      { name: 'PostgreSQL', url: 'https://www.postgresql.org/' },
      { name: 'Apache Cassandra', url: 'https://cassandra.apache.org/' },
      { name: 'Apache HBase', url: 'https://hbase.apache.org/' },
      { name: 'Apache Spark', url: 'https://spark.apache.org/' },
      { name: 'Apache Ozone', url: 'https://ozone.apache.org/' },
      { name: 'Apache Kafka', url: 'https://kafka.apache.org/' },
      { name: 'Redis', url: 'https://redis.io/' },
    ],
  },
  {
    id: 'ai-engineering',
    title: 'AI Engineering & LLM Workflows',
    tagline: 'Local Inference & Multi-Model Orchestration',
    summary:
      'Building developer tooling and agentic coding workflows combining self-hosted local models with hosted API providers—evaluating trade-offs across latency, privacy, and reasoning quality.',
    tools: [
      { name: 'Ollama', url: 'https://ollama.com/' },
      { name: 'OpenCode', url: 'https://opencode.ai/' },
      { name: 'Local LLMs', url: 'https://ollama.com/library' },
      { name: 'Multi-Provider APIs', url: '#teaching' },
      { name: 'Agent Orchestration', url: '/projects/' },
    ],
  },
  {
    id: 'devops',
    title: 'Software Lifecycle & DevOps',
    tagline: 'GitOps, IaC & Observability',
    summary:
      'Automating build, verification, and deployment workflows using container orchestration, declarative infrastructure-as-code, and full-stack telemetry.',
    tools: [
      { name: 'Kubernetes', url: 'https://kubernetes.io/' },
      { name: 'OpenTofu', url: 'https://opentofu.org/' },
      { name: 'SonarQube', url: 'https://www.sonarsource.com/products/sonarqube/' },
      { name: 'Prometheus', url: 'https://prometheus.io/' },
      { name: 'Grafana', url: 'https://grafana.com/' },
      { name: 'Loki', url: 'https://grafana.com/oss/loki/' },
    ],
  },
  {
    id: 'mentoring',
    title: 'IT Mentoring & Curriculum Development',
    tagline: 'University & BFI Instruction · Since 2024',
    summary:
      'Designing practical curricula and guiding BFI apprentice cohorts (since 2024) and university students (2025-2027) from core fundamentals to collaborative software engineering.',
    tools: [
      { name: 'Universität Klagenfurt (2025-2027)', url: '#teaching' },
      { name: 'BFI Curriculum & Training (Since 2024)', url: '#teaching' },
      { name: 'Live Code Walkthroughs', url: '#teaching' },
    ],
  },
];

export const teachingSummary = {
  university: {
    institution: 'Universität Klagenfurt',
    period: '2025 - 2027',
    scaleNote: 'Austrian evaluation scale (1.0 = best, 5.0 = lowest)',
    courses: [
      {
        name: 'Compiler Construction',
        term: 'Summer 2026',
        type: 'Practical Course',
        enrolled: 20,
        rating: '1.60',
        participationQuote: '13 / 20 (65%)',
        highlights: [
          '92.3% of respondents awarded the highest grade (1); remaining entries left unanswered',
          'Hands-on MicroJava compiler extensions bridging language theory to JVM bytecode',
          'Weekly practical assignments, structured lecture notes, and interactive Q&A',
        ],
      },
      {
        name: 'Software Engineering II',
        term: 'Summer 2026',
        type: 'Team Project Course',
        enrolled: 21,
        rating: '1.66',
        participationQuote: '4 / 21 (19%)',
        highlights: [
          'Supervised 5-6 person student teams building an Android game end-to-end',
          'Coordinated split backend and frontend sub-teams collaborating via GitHub workflows',
          'Mentored architecture decisions, code reviews, and iterative milestone delivery',
        ],
      },
      {
        name: 'Structured & Object-Based Programming with Java',
        term: '2025',
        type: 'Practical Course',
        enrolled: 26,
        rating: '1.22',
        participationQuote: '9 / 26 (34.6%)',
        highlights: [
          'Live collaborative coding and real-time debugging driven by student input',
          'Visual breakdown of recursion, object models, and core mechanics',
          'Hybrid-friendly support accommodating working students',
        ],
      },
      {
        name: 'Software Engineering I',
        term: '2025',
        type: 'Practical Course',
        enrolled: 23,
        rating: '1.73',
        participationQuote: '12 / 23 (52.2%)',
        highlights: [
          'Applied testing workflows (including Mockito) and detailed Q&A',
          'Student-led walkthroughs and iterative feedback on engineering tasks',
        ],
      },
    ] satisfies CourseHighlight[],
  },
  vocational: {
    institution: 'BFI (Berufsförderungsinstitut)',
    period: 'Since 2024',
    cohortLabel: 'Curriculum Design & Apprentice Instruction · Beginner to Advanced',
    tracks: [
      {
        title: 'Databases & Data Engineering',
        level: 'Beginner → Advanced',
        summary:
          'Authored and delivered a progressive database curriculum taking apprentices from relational modeling and SQL fundamentals to indexing, transactions, and query optimization.',
        topics: ['Curriculum Design', 'Relational Modeling', 'SQL & Query Tuning', 'Transactions & Indexing'],
      },
      {
        title: 'Software Engineering with Java',
        level: 'Basics → Advanced',
        summary:
          'Designed and taught a structured Java track guiding apprentices from core syntax and OOP principles to clean architecture, unit testing, and collaborative team workflows.',
        topics: ['Curriculum Design', 'OOP & Clean Code', 'Java Ecosystem', 'Testing & Team Projects'],
      },
    ] satisfies VocationalTrack[],
  },
};