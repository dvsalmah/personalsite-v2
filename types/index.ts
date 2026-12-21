export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  context: string;
  logo: string;
  github?: string;
  liveDemo?: string;
  priority?: boolean;
}

export interface Challenge {
  title: string;
  problem: string;
  solution: string;
  result: string;
}

export type MetricsMap = Record<string, string>;

export interface FEProjectDetail {
  type: "fe";
  title: string;
  tagline: string;
  teamSize: string;
  year: string;
  images?: string[];
  bannerImage?: string;
  overview: string;
  features: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  title?: string;
  year: string;
  role: string;
  description: string;
  tech?: string[];
  priority?: boolean;
}

export interface SkillCategory {
  title: string;
  badges: string[];
}

export interface SocialLink {
  href: string;
  label: string;
  icon: "mail" | "github" | "linkedin" | "instagram";
  external?: boolean;
}

export interface Photo {
  id: number;
  src: string;
  alt: string;
}

export interface SanityImageRef {
  asset: { _ref: string };
  hotspot?: object;
}

export interface SanityChallenge {
  title: string;
  problem: string;
  solution: string;
  result: string;
}

export interface SanityMetricItem {
  key: string;
  value: string;
}

export interface SanityProject {
  _id: string;
  _createdAt: string;
  title: string;
  slug: { current: string };
  projectType: "pm" | "fe";
  tagline?: string;
  description?: string;
  tags?: string[];
  context?: string;
  priority?: boolean;
  logoUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  year?: string;
  teamSize?: string;
  overview?: string;
  bannerImageUrl?: string;
  imageUrls?: string[];
  externalImageUrls?: string[];
  features?: string[];
  technologies?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SanityProjectCard {
  _id: string;
  title: string;
  slugStr: string;
  projectType: "pm" | "fe";
  tagline?: string;
  description?: string;
  overview?: string;
  tags?: string[];
  technologies?: string[];
  category?: string;
  role?: string;
  year?: string;
  context?: string;
  priority?: boolean;
  logoUrl?: string;
  githubUrl?: string;
  repoUrl?: string;
  liveDemoUrl?: string;
  liveUrl?: string;
  bannerImageUrl?: string;
  imageUrls?: string[];
  externalImageUrls?: string[];
}
