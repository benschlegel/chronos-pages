import { z } from "astro/zod";

/** Groups of the sidebar, in the order they are displayed */
export const SECTIONS = ["Start here", "Guides", "Commands", "Help"] as const;

export const postSchema = z
  .object({
    title: z.string(),
    /** Replaces the title in search engines and tabs, for pages whose title only makes sense within the wiki */
    metaTitle: z.string().optional(),
    description: z.string(),
    /** Position within its section */
    order: z.number().default(99),
    section: z.enum(SECTIONS).optional(),
    /** Displayed on the landing page */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    author: z.string().optional(),
    /** Only used by the changelog */
    pubDatetime: z.date().optional(),
  })
  .strict();

export type PostFrontmatter = z.infer<typeof postSchema>;
