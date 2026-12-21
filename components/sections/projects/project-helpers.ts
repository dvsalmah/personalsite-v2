import type { SanityProjectCard } from "@/types/sanity";

export function formatCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(3, "0");
  const all = String(Math.max(1, total)).padStart(3, "0");
  return `${current} / ${all}`;
}

export function getProjectCover(project: SanityProjectCard): string | null {
  return (
    project.bannerImageUrl ||
    project.imageUrls?.[0] ||
    project.externalImageUrls?.[0] ||
    project.logoUrl ||
    null
  );
}

export function getProjectGallery(project: SanityProjectCard): string[] {
  const candidates = [
    project.bannerImageUrl,
    ...(project.imageUrls ?? []),
    ...(project.externalImageUrls ?? []),
  ].filter((url): url is string => Boolean(url));

  return Array.from(new Set(candidates));
}

export function getProjectContextLabel(project: SanityProjectCard): string {
  return project.context === "Team Project" ? "Team Project" : "Personal Project";
}

export function getProjectPrimaryTag(project: SanityProjectCard): string {
  return project.category || project.tags?.[0] || project.technologies?.[0] || "CASE STUDY";
}

