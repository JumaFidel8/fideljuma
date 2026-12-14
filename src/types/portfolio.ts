export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'experience'
  | 'insights'
  | 'contact';

export type ProjectCategory =
  | 'all'
  | 'research-ict'
  | 'ngo-institutional'
  | 'business-digital'
  | 'creative-brands';

export interface ServiceArea {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  providerScope: 'Independent Delivery' | 'Independent & Partner Delivery';
  providerNote: string;
  capabilities: string[];
  deliverables: string[];
  toolsAndEvidence: string[];
}

export interface CaseStudySection {
  overview: string;
  problem: string;
  responsibilities: string[];
  technologiesAndMethods: string[];
  deliverables: string[];
  resultsAndEvidence: string[];
  privacyNote?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  sector: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  roleAttribution: string;
  yearOrPeriod: string;
  featured: boolean;
  summary: string;
  imagePath: string;
  imageAlt: string;
  liveUrl?: string;
  liveLabel?: string;
  tags: string[];
  caseStudy: CaseStudySection;
}

export interface ResearchPaper {
  index: string;
  title: string;
  focus: string;
  highlights: string;
  url: string;
  publicationType: string;
}

export interface ExperienceItem {
  role: string;
  organisation: string;
  period: string;
  employmentType: string;
  location: string;
  summary: string;
  highlights: string[];
  category: 'professional' | 'community';
}

export interface EducationItem {
  qualification: string;
  institution: string;
  period: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface InsightArticle {
  slug: string;
  index: string;
  category: string;
  readTime: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  relatedProjectSlug?: string;
  relatedUrl?: string;
  relatedUrlLabel?: string;
  body: string[];
  takeaways: string[];
}
