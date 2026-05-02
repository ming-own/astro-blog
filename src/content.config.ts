import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const langSchema = z.enum(["zh", "en"]).default("zh");
const accentSchema = z.enum(["teal", "indigo", "coral", "amber"]).default("teal");
const projectCategorySchema = z
  .enum(["ai", "backend", "open-source", "course", "other"])
  .default("other");

const imageSchema = z
  .object({
    src: z.string().url(),
    alt: z.string().min(1),
    credit: z.string().optional(),
    creditUrl: z.string().url().optional(),
  })
  .default({
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&q=85",
    alt: "桌面上的笔记本电脑与代码编辑器",
  });

const seriesSchema = z
  .object({
    key: z.string().min(1),
    title: z.string().min(1),
    order: z.number().int().positive().default(1),
  })
  .optional();

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    path: z.string().min(1),
    lang: langSchema,
    translationKey: z.string().optional(),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default("笔记"),
    readingTime: z.string().default("5 min"),
    tags: z.array(z.string()).default([]),
    series: seriesSchema,
    image: imageSchema,
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string().min(1),
    path: z.string().min(1),
    lang: langSchema,
    translationKey: z.string().optional(),
    description: z.string().min(1),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    category: projectCategorySchema,
    type: z.string().min(1),
    status: z.enum(["completed", "in-progress", "planned"]).default("planned"),
    statusLabel: z.string().min(1),
    highlights: z.array(z.string()).default([]),
    accent: accentSchema,
    image: imageSchema,
    featured: z.number().int().positive().optional(),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string().min(1),
    path: z.string().min(1),
    lang: langSchema,
    description: z.string().min(1),
    updatedDate: z.coerce.date(),
  }),
});

export const collections = {
  blog,
  projects,
  legal,
};
