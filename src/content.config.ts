import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    group: z.enum(["research", "engineering", "game", "graphics"]),
    groupOrder: z.number(),
    paperUrl: z.string().url().optional(),
    previewVideo: z.string().optional(),
    previewCover: z.string().optional(),
    previewCoverAlt: z.string().optional(),
    category: z.string(),
    period: z.string(),
    order: z.number(),
    summary: z.string(),
    role: z.string(),
    focus: z.string(),
    lead: z.string(),
    cover: z.string().nullable().default(null),
    coverAlt: z.string().default(""),
    heroCover: z.string().optional(),
    heroAlt: z.string().optional(),
    heroVideo: z.object({
      src: z.string(),
      compactSrc: z.string().optional(),
      label: z.string(),
      time: z.string(),
    }).optional(),
    imageNote: z.string().optional(),
    caseStudy: z.object({
      contribution: z.string(),
      status: z.string(),
      heroAction: z.object({
        label: z.string(),
        heading: z.string(),
      }).optional(),
      comparisonKey: z.array(z.object({
        position: z.string(),
        label: z.string(),
      })).optional(),
      stages: z.array(z.object({
        title: z.string(),
        goal: z.string(),
        status: z.enum(["complete", "in-progress", "planned"]),
        heading: z.string().optional(),
      })).optional(),
    }).optional(),
    credits: z.string().default(""),
    draft: z.boolean().default(false),
    links: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
  }),
});
export const collections = { projects };
