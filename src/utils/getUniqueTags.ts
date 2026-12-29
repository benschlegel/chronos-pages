import type { Entry } from "./wiki";
import { slugifyAll } from "./slugify";

const getUniqueTags = (posts: Entry[]) =>
  [...new Set(posts.flatMap(({ data }) => slugifyAll(data.tags)))].sort();

export default getUniqueTags;
