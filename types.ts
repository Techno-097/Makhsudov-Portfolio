export type Language = 'uz' | 'en' | 'ru';

export interface LocalizedString {
  uz: string;
  en: string;
  ru: string;
}

export interface Project {
  id: number;
  title: string;
  category: LocalizedString;
  image: string;
  description: LocalizedString;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: 'Language' | 'Framework' | 'Tool';
  icon: string;
}

export interface Service {
  title: LocalizedString;
  description: LocalizedString;
  icon: string;
}

export interface Reason {
  title: LocalizedString;
  description: LocalizedString;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}