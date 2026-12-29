import astro from "eslint-plugin-astro";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      ".astro",
      ".husky",
      ".vscode",
      "node_modules",
      "public",
      "dist",
      "*.cjs",
    ],
  },
  tseslint.configs.recommended,
  astro.configs.recommended
);
