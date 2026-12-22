import { sanityClient } from "./client";
import type { Experience } from "@/types";
import type { SanityProject, SanityProjectCard } from "@/types/sanity";

const imageUrlProjection = (field: string) =>
  `"${field}Url": ${field}.asset->url`;

const PROJECT_CARD_PROJECTION = `{
  _id,
  title,
  "slugStr": slug.current,
  projectType,
  tagline,
  description,
  overview,
  tags,
  technologies,
  category,
  role,
  year,
  context,
  priority,
  ${imageUrlProjection("logo")},
  githubUrl,
  repoUrl,
  liveDemoUrl,
  liveUrl,
  ${imageUrlProjection("bannerImage")},
  "imageUrls": images[].asset->url,
  externalImageUrls
}`;

// ─── Full detail projection ───────────────────────────────────────────────────
const PROJECT_DETAIL_PROJECTION = `{
  _id,
  _createdAt,
  title,
  slug,
  projectType,
  tagline,
  description,
  tags,
  context,
  priority,
  ${imageUrlProjection("logo")},
  githubUrl,
  liveDemoUrl,
  year,
  teamSize,
  overview,
  ${imageUrlProjection("bannerImage")},
  "imageUrls": images[].asset->url,
  externalImageUrls,
  category,
  role,
  problem,
  approach,
  myRole,
  keyFeatures,
  impact,
  challenges[] { title, problem, solution, result },
  learnings,
  metrics[] { key, value },
  prototypeUrl,
  features,
  technologies,
  liveUrl,
  repoUrl
}`;

// ─── Fetch all projects (card data only) ─────────────────────────────────────
export async function getProjects(): Promise<SanityProjectCard[]> {
  return sanityClient.fetch(
    `*[_type == "project"] | order(priority desc, _createdAt desc) ${PROJECT_CARD_PROJECTION}`
  );
}

// ─── Fetch single project by slug ─────────────────────────────────────────────
export async function getProjectBySlug(slug: string): Promise<SanityProject | null> {
  return sanityClient.fetch(
    `*[_type == "project" && slug.current == $slug][0] ${PROJECT_DETAIL_PROJECTION}`,
    { slug }
  );
}

// ─── Fetch all slugs (for generateStaticParams) ───────────────────────────────
export async function getAllProjectSlugs(): Promise<string[]> {
  const results: { slug: string }[] = await sanityClient.fetch(
    `*[_type == "project"]{ "slug": slug.current }`
  );
  return results.map((r) => r.slug);
}

// ─── Fetch all experiences ────────────────────────────────────────────────────
export async function getExperiences(): Promise<Experience[]> {
  return sanityClient.fetch(
    `*[_type == "experience"] | order(order asc, _createdAt asc) {
      title,
      year,
      role,
      description,
      tech
    }`
  );
}
