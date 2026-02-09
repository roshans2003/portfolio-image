
export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Cloud' | 'Containers' | 'IaC' | 'CI/CD' | 'Scripting' | 'Monitoring';
  icon?: string;
  tools: string[];
  description: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  badges: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  highlights: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: 'certification' | 'award' | 'badge';
}

export interface ProfileState {
  visitedSections: string[];
  completedTasks: string[];
}
