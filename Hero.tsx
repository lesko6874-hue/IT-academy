export interface Project {
  id: string;
  title: string;
  category: 'web' | 'bot' | 'ai' | 'automation';
  description: string;
  longDescription: string;
  tags: string[];
  linesOfCode?: string;
  link?: string;
  github?: string;
  highlights: string[];
  image: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: 'programming' | 'ai' | 'tools' | 'soft';
  level: number; // 0 - 100
  iconName: string;
  description: string;
  experienceYears?: string;
  accentColor: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  achievements: string[];
  type: 'education' | 'project' | 'leadership';
  location?: string;
}

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
  iconName: string;
}
