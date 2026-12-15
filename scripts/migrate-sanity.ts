import { createClient } from "@sanity/client";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET;
const WRITE_TOKEN = process.env.SANITY_API_WRITE_TOKEN;

if (!PROJECT_ID || !DATASET) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET in .env.local"
  );
  process.exit(1);
}

if (!WRITE_TOKEN) {
  console.error(`
Missing SANITY_API_WRITE_TOKEN in .env.local

Steps to get a write token:
  1. Go to https://www.sanity.io/manage
  2. Select project: ${PROJECT_ID}
  3. Navigate to API → Tokens
  4. Click "Add API token"
  5. Name it (e.g. "Migration") and set permission to "Editor"
  6. Copy the token and add it to .env.local as:
     SANITY_API_WRITE_TOKEN=your_token_here
`);
  process.exit(1);
}

const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: "2024-01-01",
  token: WRITE_TOKEN,
  useCdn: false,
});

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

function resolvePublicAsset(publicPath: string): string | null {
  if (!publicPath || publicPath.startsWith("http")) return null;
  const resolved = path.join(PUBLIC_DIR, publicPath);
  return fs.existsSync(resolved) ? resolved : null;
}

async function uploadImage(
  publicPath: string,
  label: string
): Promise<{ _type: "image"; asset: { _type: "reference"; _ref: string } } | null> {
  const filePath = resolvePublicAsset(publicPath);
  if (!filePath) {
    console.warn(`  ⚠  Image not found locally, skipping: ${publicPath}`);
    return null;
  }

  const ext = path.extname(filePath).replace(".", "");
  const filename = path.basename(filePath);
  const contentType =
    ext === "webp" ? "image/webp" : ext === "png" ? "image/png" : "image/jpeg";

  console.log(`  📤 Uploading image [${label}]: ${filename}`);
  const stream = fs.createReadStream(filePath);
  const asset = await client.assets.upload("image", stream, { filename, contentType });

  return {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
  };
}

async function uploadImages(
  imagePaths: string[] | undefined,
  label: string
): Promise<Array<{ _type: "image"; asset: { _type: "reference"; _ref: string }; _key: string }>> {
  if (!imagePaths || imagePaths.length === 0) return [];
  const results = [];
  for (let i = 0; i < imagePaths.length; i++) {
    const ref = await uploadImage(imagePaths[i], `${label} [${i + 1}/${imagePaths.length}]`);
    if (ref) {
      results.push({ ...ref, _key: `img_${i}_${Date.now()}` });
    }
  }
  return results;
}

function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function documentExists(slug: string): Promise<boolean> {
  const result = await client.fetch<number>(
    `count(*[_type == "project" && slug.current == $slug])`,
    { slug }
  );
  return result > 0;
}

// ═══════════════════════════════════════════════════════════════════════════════
//  LOCAL DATA — projects.data.ts
// ═══════════════════════════════════════════════════════════════════════════════
interface LocalProject {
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

const projects: LocalProject[] = [
    {
    id: "personalsite-v1",
    title: "PersonalSite-v1",
    tagline: "Modern Portfolio Crafted with Performance & Motion",
    description:
      "Personal portfolio website built with React.js, JavaScript, and ShadcnUI.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "ShadcnUI", "Framer Motion"],
    context: "Personal Project",
    github: "https://github.com/dvsalmah/PersonalSite-v1",
    liveDemo: "https://dealovaa-site.vercel.app",
    logo: "/assets/personalsite-icon.webp",
  },
  {
    id: "Taskly-app",
    title: "Taskly-app",
    tagline: "A Task Management platform for individuals and Teams",
    description:
      "Taskly is a web-based task management platform designed to help individuals and teams stay organized and productive.",
    tags: ["Inertia.js", "Laravel", "Tailwind CSS", "Shadcn UI"],
    context: "Personal Project",
    github: "https://github.com/dvsalmah/Taskly-app",
    liveDemo: "https://taskly-app-3k0w.onrender.com",
    logo: "/assets/personalsite-1.webp",
  },
  {
    id: "Indri Collection Website",
    title: "Indri Collection",
    tagline: "Built a website for Indri Collection as part of the Bakti Champions Movement initiative.",
    description:
      "Built a website for Indri Collection as part of the Bakti Champions Movement initiative, helping the business transition into the digital space.",
    tags: ["React.js", "Vite", "Tailwind CSS", "Shadcn UI"],
    context: "Team Project",
    github: "https://github.com/femnixx/indri-collection-website",
    liveDemo: "https://indri-collection.vercel.app",
    logo: "/assets/personalsite-2.webp",
  },
  {
    id: "Metrica",
    title: "Metrica",
    tagline: "Your financial metric calculator and visualizer",
    description:
      "Metrica is a web-based financial visualizer designed to help individuals and teams track and analyze their finances metric.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    context: "Personal Project",
    github: "https://github.com/dvsalmah/metrica",
    liveDemo: "https://metriica.vercel.app",
    logo: "/assets/personalsite-3.webp",
  },
  {
    id: "PersonalSite-v2",
    title: "PersonalSite-v2",
    tagline: "Modern personal portfolio website build with Next.Js, TypeScript, and Shadcn UI",
    description:
      "My newest personal portfolio website to showcase my projects and case studies",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    context: "Personal Project",
    github: "https://github.com/dvsalmah/personalsite-v2",
    liveDemo: "https://dealovaa.com",
    logo: "/assets/personalsite-3.webp",
  },
];

interface ChallengeItem {
  title: string;
  problem: string;
  solution: string;
  result: string;
}


interface FEDetail {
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

type ProjectDetail = FEDetail;

const projectDetails: Record<string, ProjectDetail> = {
  "personalsite-v1": {
    type: "fe",
    title: "PersonalSite-v1",
    tagline: "Modern Portfolio Crafted with Performance & Motion in Mind",
    teamSize: "Personal Project",
    year: "2026",
    images: [
      "https://cdn.jsdelivr.net/gh/dvsalmah/PersonalSite-v1@main/public/assets/preview-1.png",
      "https://cdn.jsdelivr.net/gh/dvsalmah/PersonalSite-v1@main/public/assets/preview-2.png",
      "https://cdn.jsdelivr.net/gh/dvsalmah/PersonalSite-v1@main/public/assets/preview-3.png",
    ],
    overview:
      "My personal portfolio website built to showcase projects and PM case studies with a focus on performance, accessibility, and delightful user experience.",
    features: [
      "Responsive design",
      "Dynamic project routing",
      "Smooth animations",
      "Project Showcase",
      "Performance optimized",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
    liveUrl: "https://dealovaa-site.vercel.app",
    repoUrl: "https://github.com/dvsalmah/PersonalSite-v1",
  },

  "Taskly-app": {
    type: "fe",
    title: "Taskly-app",
    tagline: "A Task Management platform for individuals and Teams",
    teamSize: "Personal Project",
    year: "2026",
    images: [
      "https://cdn.jsdelivr.net/gh/dvsalmah/Taskly-app@main/public/assets/preview-1.png",
      "https://cdn.jsdelivr.net/gh/dvsalmah/Taskly-app@main/public/assets/preview-2.png",
      "https://cdn.jsdelivr.net/gh/dvsalmah/Taskly-app@main/public/assets/preview-3.png",
    ],
    overview:
      "Taskly is a web-based task management platform designed to help individuals and teams stay organized and productive. With features like task tracking, project organization, and team collaboration, Taskly makes it easy to manage your work and stay on top of your goals.",
    features: [
      "Responsive design",
      "Vital Task",
      "Task Category",
      "Team collaboration",
      "Performance optimized",
    ],
    technologies: ["Inertia.js", "Laravel", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://taskly-app-3k0w.onrender.com",
    repoUrl: "https://github.com/dvsalmah/Taskly-app",
  },

  "Indri Collection Website": {
    type: "fe",
    title: "Indri Collection Website",
    tagline: "Built a website for Indri Collection as part of the Bakti Champions Movement initiative.",
    teamSize: "Team Project",
    year: "2026",
    images: [
      "https://cdn.jsdelivr.net/gh/femnixx/indri-collection-website@main/public/preview-1.png",
      "https://cdn.jsdelivr.net/gh/femnixx/indri-collection-website@main/public/preview-2.png",
      "https://cdn.jsdelivr.net/gh/femnixx/indri-collection-website@main/public/preview-3.png",
    ],
    overview:
      "Built a website for Indri Collection as part of the Bakti Champions Movement initiative, helping the business transition into the digital space through improved product visibility, branding, and customer engagement.",
    features: [
      "Responsive design",
      "Product Showcase",
      "Team collaboration",
      "Performance optimized",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://indricollection.my.id",
    repoUrl: "https://github.com/femnixx/indri-collection-website",
  },

  Metrica: {
    type: "fe",
    title: "Metrica",
    tagline: "A Metric Financial Visualizer",
    teamSize: "Personal Project",
    year: "2026",
    images: [
      "https://cdn.jsdelivr.net/gh/dvsalmah/metrica@main/public/preview-1.png",
      "https://cdn.jsdelivr.net/gh/dvsalmah/metrica@main/public/preview-2.png",
    ],
    overview:
      "Metrica is a web-based Financial Visualizer designed to help individuals and teams track and analyze their finances metric.",
    features: [
      "Responsive design",
      "Macro data inputs",
      "Financial Metric Visualization",
      "IRR, ROI, NPV, and PBP Calculation",
      "Performance optimized",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://metrica.dealovaa.space",
    repoUrl: "https://github.com/dvsalmah/metrica",
  },

  "PersonalSite-v2": {
    type: "fe",
    title: "PersonalSite-v2",
    tagline: "Modern personal portfolio website build with Next.Js, TypeScript, and Shadcn UI",
    teamSize: "Personal Project",
    year: "2026",
    images: [
      "/assets/personalsite2-1.png",
      "/assets/personalsite2-2.png",
      "/assets/personalsite2-3.png",
    ],
    overview:
      "My newest personal portfolio website to showcase my projects and case studies",
    features: [
      "Responsive design",
      "Dynamic project routing",
      "Smooth animations",
      "Project Showcase",
      "Performance optimized",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    liveUrl: "https://dealovaa.space",
    repoUrl: "https://github.com/dvsalmah/personalsite-v2",
  },
};

async function buildSanityDoc(id: string) {
  const card = projects.find((p) => p.id === id);
  const detail = projectDetails[id];

  if (!card && !detail) {
    console.warn(`No data found for id "${id}", skipping.`);
    return null;
  }

  const title = card?.title ?? detail?.title ?? id;
  const slug = toSlug(id);

  console.log(`\nBuilding document for: ${title} (slug: ${slug})`);

  const logoRef = card?.logo ? await uploadImage(card.logo, "logo") : null;
  let bannerRef: Awaited<ReturnType<typeof uploadImage>> = null;
  let detailImageRefs: Array<{
    _type: "image";
    asset: { _type: "reference"; _ref: string };
    _key: string;
  }> = [];
  const remoteImages: string[] = [];

  if (detail) {
    if (detail.bannerImage) {
      bannerRef = await uploadImage(detail.bannerImage, "banner");
    }
    if (detail.images) {
      const localImages = detail.images.filter((img) => !img.startsWith("http"));
      const remoteImgs = detail.images.filter((img) => img.startsWith("http"));

      detailImageRefs = await uploadImages(localImages, "gallery");
      remoteImages.push(...remoteImgs);

      if (remoteImgs.length > 0) {
        console.log(
          `  ℹ  ${remoteImgs.length} remote image(s) stored as external URLs`
        );
      }
    }
  }

  // ── Assemble document ─────────────────────────────────────────────────────
  const doc: Record<string, unknown> = {
    _type: "project",
    slug: { _type: "slug", current: slug },

    // Card fields
    title,
    tagline: card?.tagline ?? detail?.tagline ?? "",
    description: card?.description ?? "",
    tags: card?.tags ?? [],
    context: card?.context ?? "",
    priority: card?.priority ?? false,
    ...(card?.github && { githubUrl: card.github }),
    ...(card?.liveDemo && { liveDemoUrl: card.liveDemo }),
    ...(logoRef && { logo: logoRef }),

    // Common detail fields
    projectType: detail?.type ?? "fe",
    year: detail?.year ?? "",
    teamSize: detail?.teamSize ?? "",
    overview: detail?.overview ?? "",
    ...(bannerRef && { bannerImage: bannerRef }),
    ...(detailImageRefs.length > 0 && { images: detailImageRefs }),
    ...(remoteImages.length > 0 && { externalImageUrls: remoteImages }),
  };

  if (detail?.type === "fe") {
    const fe = detail as FEDetail;
    doc.features = fe.features;
    doc.technologies = fe.technologies;
    if (fe.liveUrl) doc.liveUrl = fe.liveUrl;
    if (fe.repoUrl) doc.repoUrl = fe.repoUrl;
  }

  return { slug, doc };
}

async function main() {
  console.log("Sanity Portfolio Migration Script")
  console.log(`Project: ${PROJECT_ID}`);
  console.log(`Dataset:  ${DATASET}`);

  const allIds = Array.from(
    new Set([
      ...projects.map((p) => p.id),
      ...Object.keys(projectDetails),
    ])
  );

  console.log(`Found ${allIds.length} unique projects to migrate:\n`);
  allIds.forEach((id) => console.log(`${id}`));

  let created = 0;
  let skipped = 0;
  let failed = 0;

  for (const id of allIds) {
    try {
      const result = await buildSanityDoc(id);
      if (!result) {
        failed++;
        continue;
      }

      const { slug, doc } = result;

      // Idempotency: skip if already exists
      const exists = await documentExists(slug);
      if (exists) {
        console.log(
          `Already exists: "${slug}", skipping (delete first to re-migrate).`
        );
        skipped++;
        continue;
      }

      await client.create(doc as Parameters<typeof client.create>[0]);
      console.log(`Created: ${String(doc.title)} (slug: ${slug})`);
      created++;
    } catch (err) {
      console.error(`Failed for "${id}":`, err);
      failed++;
    }
  }

  console.log("\n════════════════════════════════════════");
  console.log("Migration Summary:");
  console.log(`Created  : ${created}`);
  console.log(`Skipped  : ${skipped}`);
  console.log(`Failed   : ${failed}`);
  console.log("════════════════════════════════════════\n");

  if (failed > 0) {
    console.log("Some documents failed. Common causes:");
    console.log('Schema type "project" not yet defined in Sanity Studio');
    console.log("Invalid token or insufficient permissions");
    console.log("Network issues\n");
  }

  if (failed === 0 && skipped === 0) {
    console.log("Migration complete! Check Sanity Studio at /studio");
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
