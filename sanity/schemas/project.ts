import { defineField, defineType } from "sanity";

// ── Challenge object ───────────────────────────────────────────────────────────
const challengeType = defineType({
  name: "challenge",
  title: "Challenge",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "problem", title: "Problem", type: "text" }),
    defineField({ name: "solution", title: "Solution", type: "text" }),
    defineField({ name: "result", title: "Result", type: "text" }),
  ],
});

// ── Metric item object ─────────────────────────────────────────────────────────
const metricItemType = defineType({
  name: "metricItem",
  title: "Metric",
  type: "object",
  fields: [
    defineField({ name: "key", title: "Key", type: "string" }),
    defineField({ name: "value", title: "Value", type: "string" }),
  ],
});

// ── Main project schema ────────────────────────────────────────────────────────
export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "card", title: "Card (Grid)" },
    { name: "detail", title: "Detail Page" },
    { name: "pm", title: "PM Specific" },
    { name: "fe", title: "FE Specific" },
  ],
  fields: [
    // ─── Identity ──────────────────────────────────────────────────────────
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "card",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "card",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "projectType",
      title: "Project Type",
      type: "string",
      group: "card",
      options: { list: ["pm", "fe"] },
      validation: (Rule) => Rule.required(),
    }),

    // ─── Card fields ────────────────────────────────────────────────────────
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      group: "card",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      group: "card",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      group: "card",
    }),
    defineField({
      name: "context",
      title: "Context",
      type: "string",
      group: "card",
    }),
    defineField({
      name: "priority",
      title: "Priority (Featured)",
      type: "boolean",
      group: "card",
      initialValue: false,
    }),
    defineField({
      name: "logo",
      title: "Logo / Icon",
      type: "image",
      group: "card",
      options: { hotspot: true },
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      group: "card",
    }),
    defineField({
      name: "liveDemoUrl",
      title: "Live Demo URL",
      type: "url",
      group: "card",
    }),

    // ─── Detail common ──────────────────────────────────────────────────────
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "detail",
    }),
    defineField({
      name: "teamSize",
      title: "Team Size",
      type: "string",
      group: "detail",
    }),
    defineField({
      name: "overview",
      title: "Overview",
      type: "text",
      group: "detail",
    }),
    defineField({
      name: "bannerImage",
      title: "Banner Image",
      type: "image",
      group: "detail",
      options: { hotspot: true },
    }),
    defineField({
      name: "images",
      title: "Gallery Images (local uploads)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      group: "detail",
    }),
    defineField({
      name: "externalImageUrls",
      title: "External Image URLs (CDN)",
      type: "array",
      of: [{ type: "url" }],
      group: "detail",
    }),

    // ─── PM Specific ────────────────────────────────────────────────────────
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "pm",
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      group: "pm",
    }),
    defineField({
      name: "problem",
      title: "Problem Statement",
      type: "text",
      group: "pm",
    }),
    defineField({
      name: "approach",
      title: "Approach",
      type: "text",
      group: "pm",
    }),
    defineField({
      name: "myRole",
      title: "My Role (bullet points)",
      type: "array",
      of: [{ type: "string" }],
      group: "pm",
    }),
    defineField({
      name: "keyFeatures",
      title: "Key Features",
      type: "array",
      of: [{ type: "string" }],
      group: "pm",
    }),
    defineField({
      name: "impact",
      title: "Impact",
      type: "array",
      of: [{ type: "string" }],
      group: "pm",
    }),
    defineField({
      name: "challenges",
      title: "Challenges",
      type: "array",
      of: [{ type: "challenge" }],
      group: "pm",
    }),
    defineField({
      name: "learnings",
      title: "Learnings",
      type: "array",
      of: [{ type: "string" }],
      group: "pm",
    }),
    defineField({
      name: "metrics",
      title: "Metrics",
      type: "array",
      of: [{ type: "metricItem" }],
      group: "pm",
    }),
    defineField({
      name: "prototypeUrl",
      title: "Prototype URL",
      type: "url",
      group: "pm",
    }),

    // ─── FE Specific ────────────────────────────────────────────────────────
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [{ type: "string" }],
      group: "fe",
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [{ type: "string" }],
      group: "fe",
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
      group: "fe",
    }),
    defineField({
      name: "repoUrl",
      title: "Repository URL",
      type: "url",
      group: "fe",
    }),
  ],
});

export const schemaTypes = [challengeType, metricItemType, projectSchema];
