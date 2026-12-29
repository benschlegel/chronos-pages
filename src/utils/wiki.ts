import { getCollection, type CollectionEntry } from "astro:content";
import { SECTIONS } from "@content/_schemas";
import getSortedPosts from "./getSortedPosts";

export type WikiEntry = CollectionEntry<"docs"> | CollectionEntry<"commands">;
export type Entry = WikiEntry | CollectionEntry<"changelog">;

const BASE_PATHS = {
  docs: "/docs",
  commands: "/docs/commands",
  changelog: "/changelog",
};

export const getHref = (entry: Entry) =>
  `${BASE_PATHS[entry.collection]}/${entry.id}/`;

const isPublished = ({ data }: Entry) => !data.draft;

export async function getChangelog() {
  return getSortedPosts(await getCollection("changelog"));
}

/** Pages of the wiki, grouped and ordered like in the sidebar */
export async function getWikiSections() {
  const entries: WikiEntry[] = [
    ...(await getCollection("docs", isPublished)),
    ...(await getCollection("commands", isPublished)),
  ];
  const getSection = ({ collection, data }: WikiEntry) =>
    data.section ?? (collection === "commands" ? "Commands" : "Guides");

  return SECTIONS.map(title => ({
    title,
    entries: entries
      .filter(entry => getSection(entry) === title)
      .sort((a, b) => a.data.order - b.data.order),
  })).filter(({ entries }) => entries.length > 0);
}

export async function getWikiEntries() {
  return (await getWikiSections()).flatMap(({ entries }) => entries);
}

export async function getAllEntries(): Promise<Entry[]> {
  return [...(await getWikiEntries()), ...(await getChangelog())];
}
