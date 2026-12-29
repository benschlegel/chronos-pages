<h3 align="center">
  <img src="public/chronos-icon.png" width="120" alt="Logo"/><br/>
  <br/>
  Website and wiki for <a href="https://github.com/benschlegel/Chronos">Chronos</a>, a Discord bot that lets you set reminders using natural language.
</h3>

<h6 align="center">
  <a href="#showcase">Showcase</a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="#getting-started">Getting Started</a>
  ·
  <a href="#adding-content">Adding content</a>
</h6>

<p align="center">
  <a href="https://github.com/benschlegel/chronos-pages/stargazers">
    <img alt="Stargazers" src="https://img.shields.io/github/stars/benschlegel/chronos-pages?style=for-the-badge&logo=starship&color=C9CBFF&logoColor=D9E0EE&labelColor=302D41"/></a>
  <a href="https://github.com/benschlegel/chronos-pages/issues">
    <img alt="Issues" src="https://img.shields.io/github/issues/benschlegel/chronos-pages?style=for-the-badge&logo=gitbook&color=B5E8E0&logoColor=D9E0EE&labelColor=302D41"/></a>
  <a href="https://github.com/benschlegel/chronos-pages/graphs/contributors">
    <img alt="Contributors" src="https://img.shields.io/github/contributors/benschlegel/chronos-pages?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNEOUUwRUUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS11c2VyIj48cGF0aCBkPSJNMTkgMjF2LTJhNCA0IDAgMCAwLTQtNEg5YTQgNCAwIDAgMC00IDR2MiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iNyIgcj0iNCIvPjwvc3ZnPg==&logoColor=fff&style=for-the-badge&labelColor=302D41&color=7dc4e4"/></a>
  <a href="https://chronos.bschlegel.com">
    <img alt="Link to website" src="https://img.shields.io/badge/View%20Website-000?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNEOUUwRUUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1nbG9iZSI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiLz48cGF0aCBkPSJNMTIgMmExNC41IDE0LjUgMCAwIDAgMCAyMCAxNC41IDE0LjUgMCAwIDAgMC0yMCIvPjxwYXRoIGQ9Ik0yIDEyaDIwIi8+PC9zdmc+&logoColor=fff&style=for-the-badge&labelColor=302D41&color=eed49f"/></a>
  <a href="https://discord.com/oauth2/authorize?client_id=1585814307365462048">
    <img alt="Add to Discord" src="https://img.shields.io/badge/Add%20to%20Discord-000?logo=discord&logoColor=D9E0EE&style=for-the-badge&labelColor=302D41&color=5865F2"/></a>
</p>

## Showcase

![Showcase (creating a reminder in Discord and receiving it)](images/demo.gif)

## Features

This project was built using [`Astro`](https://astro.build/) and [`tailwindcss`](https://tailwindcss.com/).

- 🎨 Light + dark mode (with clock view transition animation for theme switch)
- 🔎 Full-text search (with keyboard navigation) + previews when hovering links
- 📱 Fully responsive
- 📖 Wiki and guides for everything the bot can do
- 📗 Engaging landing page
- 🌟 Clean and inviting design
- 🕵 Anonymous analytics (using [`Plausible`](https://plausible.io/))

## Getting Started

First, clone the project locally and install dependencies (you need [`pnpm`](https://pnpm.io/) and the node version in `.nvmrc`).

```bash
pnpm install
pnpm dev
```

You should now be able to see the website running on `localhost:4321`.

To build the project, you can run

```bash
pnpm build
pnpm preview
```

## Adding content

All pages are markdown files under `src/content` (`docs`, `commands` and `changelog`). New files automatically show up in the sidebar and search, all available properties can be found in `src/content/_schemas.ts`.

If you want to host this yourself, make sure to change the values in `src/config.ts`.

## About

Originally based on [AstroPaper](https://github.com/satnaing/astro-paper). Not affiliated with Discord.

## Sponsor

If you like this project, you can support me here

<a href="https://ko-fi.com/bschlegel">
  <img alt="Link to Ko-fi" src="https://img.shields.io/badge/Buy%20Me%20A%20Coffee-000?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNEOUUwRUUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb2ZmZWUiPjxwYXRoIGQ9Ik0xMCAydjIiLz48cGF0aCBkPSJNMTQgMnYyIi8+PHBhdGggZD0iTTE2IDhhMSAxIDAgMCAxIDEgMXY4YTQgNCAwIDAgMS00IDRIN2E0IDQgMCAwIDEtNC00VjlhMSAxIDAgMCAxIDEtMWgxNGE0IDQgMCAxIDEgMCA4aC0xIi8+PHBhdGggZD0iTTYgMnYyIi8+PC9zdmc+&logoColor=D9E0EE&style=for-the-badge&labelColor=302D41&color=f5a97f"/></a>
