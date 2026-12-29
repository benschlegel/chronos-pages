import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { SITE } from "@config";
import { getChangelog, getHref } from "@utils/wiki";

export const GET: APIRoute = async () =>
  rss({
    title: `${SITE.title} changelog`,
    description: `New versions of ${SITE.title}, a reminder bot for Discord.`,
    site: SITE.website,
    stylesheet: "/rss/styles.xsl",
    items: (await getChangelog()).map(entry => ({
      link: getHref(entry),
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDatetime,
    })),
  });
