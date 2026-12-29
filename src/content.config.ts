import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { postSchema } from "./content/_schemas";

// The name of a file is also its url
const load = (folder: string) =>
  defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: `./src/content/${folder}` }),
    schema: postSchema,
  });

export const collections = {
  docs: load("docs"),
  commands: load("commands"),
  changelog: load("changelog"),
};
