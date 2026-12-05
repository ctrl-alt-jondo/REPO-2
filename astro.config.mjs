// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // The live URL. Used for canonical links, social previews, and the sitemap.
  site: "https://isaacmaltzer.com",

  integrations: [sitemap()],

  build: {
    // Folder for bundled CSS/JS/images/fonts. The private preview host
    // reserves names starting with "_", so preview builds use "assets".
    assets: process.env.PUBLIC_PREVIEW ? "assets" : "_astro",
  },

  // Astro downloads these from Google at build time and serves them from
  // your own domain: faster, and no third-party request on every page view.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Anton",
      cssVariable: "--font-display",
      weights: [400],
      fallbacks: ["Impact", "Arial Narrow", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-body",
      weights: [400, 500, 600],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
