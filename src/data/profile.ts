export interface SkillDomain {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  tools: { name: string; url: string }[];
}

export interface CourseHighlight {
  name: string;
  type: string;
  enrolled: number;
  rating: string;
  participationQuote: string;
  highlights: string[];
}

export const skillDomains: SkillDomain[] = [
  {
    id: 'systems-admin',
    title: 'System Administration & Security',
    tagline: 'Heterogeneous Infrastructure & Virtualization',
    summary:
      'Maintaining and securing Windows and Linux environments across virtualized and containerized infrastructure—prioritizing high availability, hardened security protocols, and proactive diagnostics.',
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
    tagline: 'Structured Knowledge Transfer',
    summary:
      'Developing practical, retention-focused curricula—decomposing complex systems visually and guiding apprentices, university cohorts, and engineering teams.',
    tools: [
      { name: 'Live Code Walkthroughs', url: '#teaching' },
      { name: 'Visual Architecture Diagrams', url: '#teaching' },
      { name: 'Apprentice & University Cohorts', url: '#teaching' },
    ],
  },
];

export const teachingSummary = {
  institution: 'Universität Klagenfurt',
  year: '2025',
  scaleNote: 'Austrian university evaluation scale (1.0 = best, 5.0 = lowest)',
  courses: [
    {
      name: 'Structured & Object-Based Programming with Java',
      type: 'Practical Course',
      enrolled: 26,
      rating: '1.22',
      participationQuote: '34.6%',
      highlights: [
        'Live collaborative coding and real-time debugging driven by student input',
        'Visual breakdown of recursion, object models, and core mechanics',
        'Hybrid-friendly support accommodating working students',
      ],
    },
    {
      name: 'Compiler Construction',
      type: 'Practical Course',
      enrolled: 15,
      rating: '1.60',
      participationQuote: '47%',
      highlights: [
        'Hands-on MicroJava compiler extensions bridging theory to JVM bytecode',
        'Weekly practical assignments with interactive Q&A and group presentations',
      ],
    },
    {
      name: 'Software Engineering I',
      type: 'Practical Course',
      enrolled: 23,
      rating: '1.73',
      participationQuote: '52.2%',
      highlights: [
        'Applied testing workflows (including Mockito) and detailed Q&A',
        'Student-led walkthroughs and iterative feedback on engineering tasks',
      ],
    },
  ] satisfies CourseHighlight[],
};