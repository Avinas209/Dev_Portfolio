
import { Project, SkillGroup, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'System.root', href: '#home' },
  { label: 'Modules', href: '#skills' },
  { label: 'Deployments', href: '#projects' },
  { label: 'Connect', href: '#contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Core Engine",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "GraphQL", level: 80 },
      { name: "TypeScript", level: 95 }
    ]
  },
  {
    category: "Frontend Layer",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TailwindCSS", level: 90 },
      { name: "Three.js", level: 60 },
      { name: "Redux / Zustand", level: 85 }
    ]
  },
  {
    category: "Infrastructure",
    skills: [
      { name: "Docker", level: 75 },
      { name: "AWS (EC2, S3)", level: 80 },
      { name: "CI/CD (Github Actions)", level: 85 },
      { name: "Terraform", level: 50 }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "OmniStream Analytics",
    description: "Real-time data processing engine for high-traffic telemetry.",
    problem: "Processing 50k+ events/sec with sub-200ms latency without ballooning cloud costs.",
    architecture: "Microservices with Redis caching and Kafka event streams.",
    techStack: ["Golang", "Kafka", "Redis", "Prometheus"],
    githubUrl: "#",
    liveUrl: "#",
    image: "https://picsum.photos/seed/omni/800/600"
  },
  {
    id: "02",
    title: "SecureVault E2EE",
    description: "Zero-knowledge encryption platform for enterprise documents.",
    problem: "Traditional cloud storage lacks verifiable privacy guarantees for sensitive IP.",
    architecture: "WebCrypto API for client-side encryption before S3 persistence.",
    techStack: ["Next.js", "WebCrypto", "S3", "Auth0"],
    githubUrl: "#",
    liveUrl: "#",
    image: "https://picsum.photos/seed/vault/800/600"
  },
  {
    id: "03",
    title: "DevGraph CMS",
    description: "Headless CMS focused on developer experience and type safety.",
    problem: "Context switching between CMS dashboard and IDE due to weak typing.",
    architecture: "Automatic TypeScript schema generation from visual field builder.",
    techStack: ["React", "Postgres", "tRPC", "Zod"],
    githubUrl: "#",
    liveUrl: "#",
    image: "https://picsum.photos/seed/graph/800/600"
  }
];
