import type { APIRoute } from "astro";
import { SITE } from "@config";
import generateOgImage from "@utils/generateOgImage";
import { getAllEntries, getHref } from "@utils/wiki";

/** Images for link previews, e.g. if someone posts a link in Discord */
export async function getStaticPaths() {
  const entries = await getAllEntries();
  return [
    {
      params: { slug: "default" },
      props: { title: "Easy reminders for Discord", description: SITE.desc },
    },
    ...entries.map(entry => ({
      params: { slug: getHref(entry).slice(1, -1) },
      props: {
        title: entry.data.title,
        description: entry.data.description,
      },
    })),
  ];
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await generateOgImage(props.title, props.description), {
    headers: { "Content-Type": "image/png" },
  });
