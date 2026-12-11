import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection, reference } from "astro:content";

const base = z.object({
  title: z.string().min(3),
  description: z.string(),
  draft: z.boolean().optional().default(false)
})

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: base.extend({
    author: reference("team"),
    date: z.iso.date()
  })
})

const team = defineCollection({
  loader: glob({ pattern: "**/*.yml", base: "./src/content/team" }),
  schema: z.object({
    name: z.string().min(3),
    github: z.url().optional(),
    site: z.url().optional()
  })
})

export const collections = { news, team };
