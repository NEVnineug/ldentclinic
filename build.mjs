// Static site build: renders src/pages.mjs into docs/ and copies assets.
// Usage: node build.mjs   (no dependencies)
import { mkdirSync, rmSync, writeFileSync, cpSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { pages } from "./src/pages.mjs";
import { layout } from "./src/lib/layout.mjs";
import { site } from "./src/data/site.mjs";

const OUT = "docs";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync("src/assets", join(OUT, "assets"), { recursive: true });

// Cache-busting version from CSS + JS content.
const version = createHash("md5")
  .update(readFileSync("src/assets/css/main.css"))
  .update(readFileSync("src/assets/js/main.js"))
  .digest("hex")
  .slice(0, 8);

for (const page of pages) {
  const html = layout({ ...page, version }, page.body());
  writeFileSync(join(OUT, page.path), html);
  console.log(`  ✓ ${page.path.padEnd(18)} ${(html.length / 1024).toFixed(1)} KB`);
}

const indexable = pages.filter((p) => !p.noindex);
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((p) => `  <url><loc>${site.domain}/${p.path === "index.html" ? "" : p.path}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /thanks.html\n\nSitemap: ${site.domain}/sitemap.xml\n`);
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`Built ${pages.length} pages → ${OUT}/ (v${version})`);
