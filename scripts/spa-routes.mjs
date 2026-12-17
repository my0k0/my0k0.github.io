// GitHub Pages has no SPA rewrites. Copy index.html to every known route
// (/blog and /blog/<slug>) so they return 200 and can be indexed,
// plus 404.html so unknown paths still load the app's 404 page.
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";

const html = "dist/index.html";
const routes = ["blog", ...readdirSync("src/posts")
  .filter((f) => f.endsWith(".md"))
  .map((f) => `blog/${f.replace(/\.md$/, "")}`)];

for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync(html, `dist/${r}/index.html`);
}
copyFileSync(html, "dist/404.html");
console.log(`spa-routes: wrote ${routes.length} routes + 404.html`);
