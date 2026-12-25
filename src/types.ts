export interface NavItem {
  name: string;
  href: string;
}

export type SkillTier = 'Core' | 'Strong' | 'Familiar';

export type SkillCategory = 
  | 'Languages' 
  | 'Backend & APIs' 
  | 'AI / Machine Learning' 
  | 'Frontend / Web Development' 
  | 'Databases' 
  | 'DevOps & Tools';

export interface SkillDetail {
  name: string;
  tier: SkillTier;
  level: string; // e.g. "Core (High Proficiency)", "Strong (Applied)", "Familiar (Foundational)"
  category: SkillCategory;
  description: string;
  whereUsed: string[];
  relatedProjects: string[];
  iconName: string;
}

export interface InternshipCompanyProject {
  id: string;
  projectNumber: string; // e.g. "Project 01"
  title: string;
  badge: string;
  technologies: string[];
  responsibilities: string[];
  impactHighlights?: { label: string; value: string; explanation?: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  type: string;
  badge: string;
  summary?: string;
  companyProjects?: InternshipCompanyProject[];
  responsibilities: string[];
  technologies: string[];
  impactHighlights?: { label: string; value: string; explanation?: string }[];
}

export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  technology: string;
  purpose: string;
  details: string;
  inputs?: string[];
  outputs?: string[];
}

export interface ProjectStructuredStory {
  problem: string;
  built: string;
  myContribution: string;
  result: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  problemStatement: string;
  shortDescription: string;
  fullDescription: string;
  category: 'AI / ML & RAG' | 'Backend & Distributed' | 'Frontend / Web' | 'Full-Stack';
  technologies: string[];
  keyFeatures: string[];
  structuredStory: ProjectStructuredStory;
  architectureOverview: string;
  architectureNodes: ArchitectureNode[];
  engineeringChallenges: string[];
  resultsAndMetrics: string[];
  impactHighlights?: {
    label: string;
    value: string;
    explanation?: string;
  }[];
  projectType: 'personal' | 'internship';
  companyName?: string;
  projectBadge?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  isFeatured: boolean;
  colorAccent: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  skills: string[];
  credentialUrl?: string;
  badgeLabel?: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  gradeLabel: string;
  location?: string;
  coursework?: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    headline: string;
    subheadline: string;
    bio: string;
    extendedBio: string[];
    location: string;
    email: string;
    phone: string;
    status: string;
    statusDetail: string;
    avatarUrl: string;
    github: string;
    linkedin: string;
    leetcode?: string;
    geeksforgeeks?: string;
    resumeUrl: string;
  };
  engineeringProfile: {
    primaryFocus: string;
    coreStack: string[];
    specializations: string[];
    languages: string[];
    backend: string[];
    aiMl: string[];
    frontend: string[];
    databases: string[];
    cloudDevOps: string[];
  };
  skills: SkillDetail[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  education: EducationItem[];
}
