import type { SanityProjectCard } from "./index";

export interface InlineInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: "text" | "email";
  hasError?: boolean;
  ariaLabel: string;
}

export interface CycleOptionProps {
  options: readonly string[];
  index: number;
  onCycle: () => void;
  ariaLabel: string;
}

export interface ContactSectionProps {
  sectionClassName?: string;
  containerClassName?: string;
}

export interface HeroSectionProps {
  sectionClassName?: string;
  containerClassName?: string;
}

export interface ProjectPreviewFrameProps {
  project: SanityProjectCard;
  prevProject: SanityProjectCard;
  nextProject: SanityProjectCard;
  activeIndex: number;
  total: number;
  onOpenDetail: () => void;
  onSelectIndex: (index: number) => void;
}

export interface ProjectIndexProps {
  projects: SanityProjectCard[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export interface ProjectDetailModalProps {
  project: SanityProjectCard | null;
  activeIndex: number;
  total: number;
  nextProject: SanityProjectCard | null;
  onClose: () => void;
  onNext: () => void;
}

export interface ProjectGridProps {
  projects: SanityProjectCard[];
  sectionClassName?: string;
  containerClassName?: string;
}

export interface HorizontalSkillsProjectsProps {
  skills: React.ReactNode;
  projects: React.ReactNode;
}

export interface ContactParticlesProps {
  config?: Record<string, any>;
}

export interface IntroStatusStep {
  at: number;
  label: string;
}

export interface IntroLoaderProps {
  onComplete?: () => void;
}
