# Chronos website

Website and wiki of [Chronos](https://github.com/benschlegel/Chronos), a Discord bot for reminders. Available at [chronos.bschlegel.com](https://chronos.bschlegel.com).

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Development

You need [Node.js](https://nodejs.org) (see `.nvmrc`) and [pnpm](https://pnpm.io) 10, e.g. by running `corepack enable`.

```bash
pnpm install
pnpm dev
```

| Command        | What it does                                       |
| :------------- | :------------------------------------------------- |
| `pnpm dev`     | Starts a local server at `localhost:4321`          |
| `pnpm build`   | Builds the website to `dist/`                      |
| `pnpm preview` | Shows the result of the last build                 |
| `pnpm check`   | Checks types                                       |
| `pnpm lint`    | Lints the code                                     |
| `pnpm format`  | Formats the code                                   |
| `pnpm cz`      | Commits changes using conventional commit messages |

## Writing content

All content is in `src/content`, the name of a file is also its url:

| Folder      | Url                |
| :---------- | :----------------- |
| `docs`      | `/docs/…`          |
| `commands`  | `/docs/commands/…` |
| `changelog` | `/changelog/…`     |

Pages show up in the sidebar, the search, the sitemap and in link previews automatically. They start with a few properties, which are defined in `src/content/_schemas.ts`:

```yaml
---
title: Dates and times
description: Displayed below the title and in link previews.
section: Guides # Group in the sidebar, not needed for commands and the changelog
order: 1 # Position within its group
featured: true # Optional, also shows the page on the landing page
tags: [dates]
---
```

Versions in the changelog need a `pubDatetime`, e.g. `2026-12-26`.

### After a new version of the bot

1. Add the version to `src/content/changelog`
2. Update the affected pages in `src/content/commands` and `src/content/docs`
3. If the bot requires different permissions, update `PERMISSIONS` in `src/config.ts` and the links in `getting-started.md` and `server-admins.md`

## Deployment

The website is hosted on Cloudflare Pages, using `pnpm build` and the folder `dist`. It needs the Node.js version in `.nvmrc`.

## License

Originally based on [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing, licensed under the MIT License.
