// Content collections = a typed "database" made of Markdown files.
// Each file in src/content/projects/ becomes one project. The schema below
// is a contract: if a file is missing a field or has a typo, the build fails
// with a clear error instead of shipping a broken page.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      roles: z.array(z.string()).default([]),
      video: z.object({
        // vimeo/youtube: id is the video ID. file: id is a direct .mp4 URL.
        provider: z.enum(["vimeo", "youtube", "file"]),
        id: z.string(),
      }),
      // CSS aspect-ratio of the video, e.g. "16/9", "4/5", "1/1".
      aspect: z.string().default("16/9"),
      // image() makes Astro resize + convert this to modern formats at build.
      thumbnail: image(),
      // reel = the showreel at the top, work = main grid, random = "Fun Randoms".
      section: z.enum(["reel", "work", "random"]).default("work"),
      // Lower numbers show first. Gaps of 10 let you slot new work in between.
      order: z.number().default(999),
      // Set to true to hide a project without deleting the file.
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
