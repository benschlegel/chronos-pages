import type { Entry } from "./wiki";

/** Newest first, posts without a date are last */
const getSortedPosts = <T extends Entry>(posts: T[]): T[] => {
  const getTime = ({ data }: T) => data.pubDatetime?.getTime() ?? 0;
  return posts
    .filter(({ data }) => !data.draft)
    .sort((a, b) => getTime(b) - getTime(a));
};

export default getSortedPosts;
