
export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  architecture: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number }[];
}

export interface NavLink {
  label: string;
  href: string;
}
