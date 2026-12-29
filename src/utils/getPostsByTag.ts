import type { Entry } from "./wiki";
import { slugifyAll } from "./slugify";

const getPostsByTag = (posts: Entry[], tag: string) =>
  posts.filter(post => slugifyAll(post.data.tags).includes(tag));

export default getPostsByTag;
