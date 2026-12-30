import type { SocialObjects } from "./types";

export const SITE = {
  website: "https://chronos.bschlegel.com/",
  author: "Ben Schlegel",
  desc: "A user-friendly Discord bot that lets you set reminders using natural language.",
  title: "Chronos",
  authorPage: "https://bschlegel.com",
  repo: "https://github.com/benschlegel/chronos-pages",
  botRepo: "https://github.com/benschlegel/Chronos",
};

/** Opens Discord, where people can choose between a server and their own account */
export const INSTALL_URL =
  "https://discord.com/oauth2/authorize?client_id=1585814307365462048";

/** Self-hosted Plausible. The script belongs to this website, its options are changed in the dashboard */
export const ANALYTICS_SCRIPT =
  "https://plausible.global.bschlegel.com/js/pa-89czNTbjBIpVglcJtmqGZ.js";

export const SOCIALS: SocialObjects = [
  {
    name: "Discord",
    // Redirects to the invite, see public/_redirects
    href: "/discord",
    linkTitle: "Join the support server",
    active: true,
  },
  {
    name: "Github",
    href: "https://github.com/benschlegel/Chronos",
    linkTitle: `${SITE.title} on Github`,
    active: true,
  },
  {
    name: "Facebook",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Facebook`,
    active: false,
  },
  {
    name: "Instagram",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Instagram`,
    active: false,
  },
  {
    name: "LinkedIn",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on LinkedIn`,
    active: false,
  },
  {
    name: "Mail",
    href: "mailto:me@bschlegel.dev",
    linkTitle: `Send an email to me`,
    active: true,
  },
  {
    name: "Kofi",
    href: "https://ko-fi.com/bschlegel",
    linkTitle: `Support ${SITE.title} on Ko-fi`,
    active: true,
  },
  {
    name: "Twitter",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Twitter`,
    active: false,
  },
  {
    name: "Twitch",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Twitch`,
    active: false,
  },
  {
    name: "YouTube",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on YouTube`,
    active: false,
  },
  {
    name: "WhatsApp",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on WhatsApp`,
    active: false,
  },
  {
    name: "Snapchat",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Snapchat`,
    active: false,
  },
  {
    name: "Pinterest",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Pinterest`,
    active: false,
  },
  {
    name: "TikTok",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on TikTok`,
    active: false,
  },
  {
    name: "CodePen",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on CodePen`,
    active: false,
  },
  {
    name: "GitLab",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on GitLab`,
    active: false,
  },
  {
    name: "Reddit",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Reddit`,
    active: false,
  },
  {
    name: "Skype",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Skype`,
    active: false,
  },
  {
    name: "Steam",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Steam`,
    active: false,
  },
  {
    name: "Telegram",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Telegram`,
    active: false,
  },
  {
    name: "Mastodon",
    href: "https://github.com/satnaing/astro-paper",
    linkTitle: `${SITE.title} on Mastodon`,
    active: false,
  },
];
