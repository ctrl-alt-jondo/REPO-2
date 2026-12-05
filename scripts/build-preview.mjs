// Builds a private-preview copy of the site into .preview/
//
// The real site lives at the root of a domain, so its links are root-absolute
// ("/work/foo/", "/_astro/x.css"). A preview host serves the files from some
// sub-folder instead, where those links would point at the wrong place. This
// script builds with PUBLIC_PREVIEW=1 (which swaps embedded players for links,
// see VideoPlayer.astro) and then rewrites every internal link to be relative.
//
// Usage: npm run build:preview
import { execSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, statSync, rmSync } from "node:fs";
import { join, relative, dirname, posix } from "node:path";

const OUT = ".preview";

rmSync(OUT, { recursive: true, force: true });
execSync(`npx astro build --outDir ${OUT}`, {
  stdio: "inherit",
  env: { ...process.env, PUBLIC_PREVIEW: "1" },
});

/** Every file under a folder, recursively. */
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** Turn a root-absolute URL into one relative to `fromFile`. */
function rel(url, fromFile) {
  const [, path, suffix = ""] = url.match(/^([^?#]*)([?#].*)?$/);
  let target = path.replace(/^\//, "");
  // Folder URLs ("/about/") need the file spelled out: a preview host won't
  // guess index.html for us.
  if (target === "" || target.endsWith("/")) target += "index.html";
  const fromDir = relative(OUT, dirname(fromFile)).split("\\").join("/");
  return posix.relative(fromDir || ".", target) + suffix;
}

let count = 0;
for (const file of walk(OUT)) {
  if (!/\.(html|css)$/.test(file)) continue;
  let s = readFileSync(file, "utf8");
  // href="/..." and src="/..." (but not protocol-relative "//host")
  s = s.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, attr, url) => `${attr}="${rel(url, file)}"`);
  // srcset="/a.webp 480w, /b.webp 960w"
  s = s.replace(/\bsrcset="([^"]*)"/g, (_, list) =>
    `srcset="${list.replace(/(^|,\s*)(\/(?!\/)[^\s,]+)/g, (__, sep, url) => sep + rel(url, file))}"`,
  );
  // CSS url(/...) in stylesheets and inline <style>
  s = s.replace(/url\((["']?)(\/(?!\/)[^)"']+)\1\)/g, (_, q, url) => `url(${q}${rel(url, file)}${q})`);
  writeFileSync(file, s);
  count++;
}
console.log(`\nPreview ready in ${OUT}/ (${count} files made relative)`);
