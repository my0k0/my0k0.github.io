import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves project sites from /<repo>/.
  // The deploy workflow sets BASE_PATH; default is "/" (local dev, user pages).
  base: process.env.BASE_PATH ?? "/",
  plugins: [tailwindcss(), reactRouter(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});
