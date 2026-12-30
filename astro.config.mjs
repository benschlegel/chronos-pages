import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://chronos.bschlegel.com/",
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: page => !/^\/(search|tags)\//.test(new URL(page).pathname),
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "one-dark-pro" },
      // Colors are picked in base.css, depending on the selected theme
      defaultColor: false,
      wrap: true,
    },
  },
});
