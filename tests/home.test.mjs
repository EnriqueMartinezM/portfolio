import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the built homepage contains a title and a heading before JavaScript runs", async () => {
  const html = await readFile("dist/index.html", "utf8");
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<main>.*<h1>[^<]+<\/h1>.*<\/main>/s);
});
