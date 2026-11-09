import { readdir, readFile, stat } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import assert from "node:assert/strict";
const root = resolve("out");
async function walk(dir) {
  const found = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = resolve(dir, item.name);
    if (item.isDirectory()) found.push(...(await walk(file)));
    else if (item.name.endsWith(".html")) found.push(file);
  }
  return found;
}
async function exists(file) {
  return stat(file)
    .then((s) => s.isFile())
    .catch(() => false);
}
const errors = [];
const files = await walk(root);
for (const file of files) {
  const html = await readFile(file, "utf8");
  assert.match(html, /<html[^>]*lang="th"/, `Missing Thai language: ${file}`);
  for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const href = match[1].split(/[?#]/)[0];
    if (!href || /^(https?:|data:|mailto:|tel:)/.test(href)) continue;
    const target = href.startsWith("/")
      ? resolve(root, `.${decodeURIComponent(href)}`)
      : resolve(dirname(file), decodeURIComponent(href));
    if (
      !(await exists(target)) &&
      !(await exists(`${target}.html`)) &&
      !(await exists(resolve(target, "index.html")))
    )
      errors.push(`${file.slice(root.length)} -> ${href}`);
  }
}
for (const path of [
  "/index.html",
  "/store.html",
  "/novels.html",
  "/novels/rain.html",
  "/novels/memory-forest.html",
  "/novels/morning-coffee.html",
  "/membership.html",
  "/library.html",
  "/account.html",
  "/admin.html",
  "/read/rain/12.html",
  "/404.html",
])
  assert.ok(await exists(root + path), `Missing route ${path}`);
assert.equal(
  errors.length,
  0,
  `Broken exported links/assets:\n${errors.join("\n")}`,
);
console.log(
  `PASS: ${files.length} HTML pages, Thai language attributes, internal links, and local assets.`,
);
