import type { APIRoute } from "astro";
import GithubSlugger from "github-slugger";
import { getAllEntries, getHref } from "@utils/wiki";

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

/** Every section is a separate result, so readers end up exactly where they want to be */
export const GET: APIRoute = async () => {
  const items = (await getAllEntries()).flatMap((entry): SearchItem[] => {
    const { title, description } = entry.data;
    const href = getHref(entry);
    const slugger = new GithubSlugger();
    // Lines starting with # are comments within code blocks
    const body = `\n${entry.body ?? ""}`.replace(/^```[\s\S]*?^```$/gm, code =>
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
