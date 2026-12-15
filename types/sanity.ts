// ─── Sanity image reference (resolved with imageUrl helper) ───────────────────
export interface SanityImageRef {
  asset: { _ref: string };
  hotspot?: object;
}

// ─── Challenge (matches 'challenge' object in schema) ─────────────────────────
export interface SanityChallenge {
  title: string;
  problem: string;
  solution: string;
  result: string;
}

// ─── Metric item (matches 'metricItem' object in schema) ──────────────────────
export interface SanityMetricItem {
  key: string;
  value: string;
}

// ─── Full project document from Sanity ───────────────────────────────────────
export interface SanityProject {
  _id: string;
  _createdAt: string;
  title: string;
  slug: { current: string };
  projectType: "pm" | "fe";

  // Card fields
  tagline?: string;
  description?: string;
  tags?: string[];
  context?: string;
  priority?: boolean;
  logoUrl?: string;         // resolved via imageUrl() in GROQ
  githubUrl?: string;
  liveDemoUrl?: string;

  // Detail common
  year?: string;
  teamSize?: string;
  overview?: string;
  bannerImageUrl?: string;  // resolved via imageUrl() in GROQ
  imageUrls?: string[];     // resolved gallery images
  externalImageUrls?: string[];

  // PM specific
  category?: string;
  role?: string;
  problem?: string;
  approach?: string;
  myRole?: string[];
  keyFeatures?: string[];
  impact?: string[];
  challenges?: SanityChallenge[];
  learnings?: string[];
  metrics?: SanityMetricItem[];
  prototypeUrl?: string;

  // FE specific
  features?: string[];
  technologies?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

// ─── Slim card type for the project grid (subset of SanityProject) ────────────
export interface SanityProjectCard {
  _id: string;
  title: string;
  slugStr: string;      
  projectType: "pm" | "fe";
  tagline?: string;
  description?: string;
  tags?: string[];
  context?: string;
  priority?: boolean;
  logoUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  bannerImageUrl?: string;
  imageUrls?: string[];
  externalImageUrls?: string[];
}
