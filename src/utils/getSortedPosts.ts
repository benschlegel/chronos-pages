import type { CollectionEntry } from "astro:content";

const getSortedPosts = (posts: CollectionEntry<"commands">[] | CollectionEntry<"docs">[] | CollectionEntry<"changelog">[]): CollectionEntry<"commands">[] | CollectionEntry<"docs">[] | CollectionEntry<"changelog">[] =>
  posts
    .filter(({ data }) => !data.draft)
    .sort(
      (a, b) =>
        Math.floor(new Date(b.data.pubDatetime).getTime() / 1000) -
        Math.floor(new Date(a.data.pubDatetime).getTime() / 1000)
    );

export default getSortedPosts;
