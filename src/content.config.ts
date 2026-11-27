import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    cover: z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }).optional(),
  }),
});

export const collections = { articles };
