export type ProjectCategory = 'All' | 'Cybersecurity' | 'AI & Data' | 'Web Engineering';

export interface HeroContent {
  statusLabel: string;
  heading: string;
  professionalTitle: string;
  tagline: string;
  profilePhotoUrl: string;
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
}

export interface EducationContent {
  institution: string;
  degree: string;
  year: string;
  division: string;
  location: string;
}

export interface TechnicalInterest {
  id: string;
  title: string;
  description: string;
  focusArea: string;
  iconKey: 'brain' | 'database' | 'shield' | 'globe' | 'code' | 'terminal';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveDemoUrl: string;
  githubUrl: string;
}

export interface AchievementItem {
  id: string;
  period: string;
  category: string;
  title: string;
  description: string;
}

export interface RoadmapTopic {
  id: string;
  title: string;
  stage: string;
  summary: string;
  focusPoints: string[];
}

export interface ContactInfo {
  heading: string;
  subheading: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  instagramUrl: string;
  instagramLabel: string;
}

export interface PortfolioData {
  hero: HeroContent;
  about: AboutContent;
  education: EducationContent;
  interests: TechnicalInterest[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  roadmap: RoadmapTopic[];
  contact: ContactInfo;
}
