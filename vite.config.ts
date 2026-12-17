import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // BASE_PATH lets the same build work at my0k0.github.io/ or at a /repo-name/ subpath
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
});
