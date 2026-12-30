import type { APIRoute } from "astro";
import GithubSlugger from "github-slugger";
import { getAllEntries, getHref } from "@utils/wiki";
import * as about from "./about.md";

export type SearchItem = {
  title: string;
  heading?: string;
  text: string;
  href: string;
};

/** Only keeps what's visible to readers */
function toPlainText(markdown: string) {
  return markdown
    .replace(/^import .*$/gm, "")
    .replace(/^<\w[\s\S]*?\/>$/gm, "")
    .replace(/^```.*$/gm, "")
    .replace(/^\|[\s:|-]+\|$/gm, "")
    .replace(/^\| ?(.*?) ?\|$/gm, "$1. ")
    .replace(/^(?:-|\d+\.) (.*?)\.?$/gm, "$1. ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(^|[^\w\\])_([^_]+)_(?!\w)/g, "$1$2")
    .replace(/\\([|<>{}_*])/g, "$1")
    .replace(/[`*]|^>\s?|^#+\s/gm, "")
    .replace(/\s*\|\s*/g, " · ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Pages that aren't part of a collection */
const OTHER_PAGES = [
  {
    title: about.frontmatter.title,
    description: about.frontmatter.description,
    href: "/about/",
    body: about.rawContent(),
  },
  {
    title: "Commands",
    description: "A list of all commands Chronos can use.",
    href: "/docs/commands/",
  },
  {
    title: "Changelog",
    description: "Changes and news for each version of Chronos.",
    href: "/changelog/",
  },
];

/** Every section is a separate result, so readers end up exactly where they want to be */
export const GET: APIRoute = async () => {
  const entries = (await getAllEntries()).map(entry => ({
    title: entry.data.title,
    description: entry.data.description,
    href: getHref(entry),
    body: entry.body,
  }));
  const items = [...entries, ...OTHER_PAGES].flatMap((page): SearchItem[] => {
    const { title, description, href } = page;
    const slugger = new GithubSlugger();
    // Lines starting with # are comments within code blocks
    const body = `\n${page.body ?? ""}`.replace(/^```[\s\S]*?^```$/gm, code =>
      code.replace(/^#/gm, " #")
    );
    const [intro, ...sections] = body.split(/^(?=#{2,4} )/m);
    return [
      { title, href, text: `${description} ${toPlainText(intro)}` },
      ...sections.map(section => {
        const [line] = section.split("\n", 1);
        const heading = toPlainText(line);
        return {
          title,
          heading,
          href: `${href}#${slugger.slug(heading)}`,
          text: toPlainText(section.slice(line.length)),
        };
      }),
    ];
  });
  return Response.json(items);
};
