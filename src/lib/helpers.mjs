import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

export const ROOT = new URL("../../", import.meta.url).pathname;
export const SRC = join(ROOT, "src");

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Read intrinsic size of a WebP / PNG file without dependencies. */
const sizeCache = new Map();
export function imageSize(rel) {
  if (sizeCache.has(rel)) return sizeCache.get(rel);
  const file = join(SRC, rel);
  if (!existsSync(file)) throw new Error(`Missing image: ${rel}`);
  const b = readFileSync(file);
  let w, h;
  if (b.toString("ascii", 0, 4) === "RIFF") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") { w = 1 + b.readUIntLE(24, 3); h = 1 + b.readUIntLE(27, 3); }
    else if (chunk === "VP8 ") { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
    else if (chunk === "VP8L") { const bits = b.readUInt32LE(21); w = (bits & 0x3fff) + 1; h = ((bits >> 14) & 0x3fff) + 1; }
  } else if (b.readUInt32BE(0) === 0x89504e47) { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  if (!w) throw new Error(`Unknown image format: ${rel}`);
  const r = { w, h };
  sizeCache.set(rel, r);
  return r;
}

/**
 * Responsive <img>. `base` like "clinic/clinic-05", `widths` the generated variants.
 */
export function img(base, { widths = [480, 1000], sizes = "100vw", alt = "", cls = "", eager = false, priority = false, style = "" } = {}) {
  const files = widths.map((w) => ({ w, rel: `assets/img/${base}-${w}.webp` }));
  const real = files.map((f) => ({ ...f, size: imageSize(f.rel) }));
  const largest = real[real.length - 1];
  const srcset = real.map((f) => `${f.rel} ${f.size.w}w`).join(", ");
  const attrs = [
    `src="${largest.rel}"`,
    real.length > 1 ? `srcset="${srcset}" sizes="${sizes}"` : "",
    `width="${largest.size.w}" height="${largest.size.h}"`,
    `alt="${esc(alt)}"`,
    eager ? "" : `loading="lazy"`,
    `decoding="async"`,
    priority ? `fetchpriority="high"` : "",
    cls ? `class="${cls}"` : "",
    style ? `style="${style}"` : "",
  ].filter(Boolean);
  return `<img ${attrs.join(" ")}>`;
}

export const icon = (name, cls = "") =>
  `<svg class="icon icon--${name}${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

export const initials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
