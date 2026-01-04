export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  period: string;
  highlights?: string[];
  category?: string;
}

export type ExperienceType =
  | "full-time"
  | "internship"
  | "contract"
  | "volunteering"
  | "virtual";

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  type: ExperienceType;
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ChatMessage {
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "achievements"
  | "contact";
