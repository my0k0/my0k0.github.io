import type { Config } from "@react-router/dev/config";

export default {
  // Static pre-rendering so the site can be hosted on GitHub Pages.
  // `npm run start` / the Dockerfile rely on SSR; they no longer apply.
  ssr: false,
  prerender: true,
  // GitHub Pages serves project sites from /<repo>/. The deploy workflow
  // sets BASE_PATH; default is "/" (local dev, user pages). Must match the
  // `base` in vite.config.ts so prerender requests aren't redirected.
  basename: process.env.BASE_PATH ?? "/",
} satisfies Config;
