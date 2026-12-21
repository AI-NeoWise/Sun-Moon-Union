import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({
    pattern: "*/README.md",
    base: "./projects",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    summary: z.string(),
    category: z.enum(["AI 基础设施", "开发者工具", "应用基础"]),
    tags: z.array(z.string()),
    language: z.string(),
    license: z.string(),
    status: z.enum(["活跃", "孵化中", "稳定"]),
    version: z.string(),
    updated: z.string(),
    since: z.string(),
    accent: z.string(),
    accentSoft: z.string(),
    repo: z.url(),
    install: z.string(),
    installLang: z.string().default("bash"),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    highlights: z
      .array(z.object({ title: z.string(), body: z.string() }))
      .min(1),
    roadmap: z
      .array(
        z.object({
          label: z.string(),
          state: z.enum(["done", "now", "next"]),
        }),
      )
      .min(1),
    contribute: z.array(z.string()).min(1),
  }),
});

export const collections = { projects };
