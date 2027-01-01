// Adds a note for people who read the page source. React cannot render HTML
// comments, so it is added to the exported files after the build.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const note = `<!--
  GET /view-source HTTP/1.1
  Host: abdulmoizhussain.me

  HTTP/1.1 200 OK
  X-Hello: source reader

  this page is a static export of a Next.js site. nothing here is hidden
  except one thing: the secret word is xyzzy. press the backtick key and type it.
  source: https://github.com/amh1k/amh1k.github.io
-->
`;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith(".html")) yield path;
  }
}

let count = 0;
for await (const file of htmlFiles("out")) {
  const html = await readFile(file, "utf8");
  if (html.includes("the secret word is")) continue;
  await writeFile(file, html.replace(/^<!DOCTYPE html>/i, (doctype) => `${doctype}\n${note}`));
  count++;
}
console.log(`postbuild: added the source note to ${count} pages`);
