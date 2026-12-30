import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the built homepage contains a title and a heading before JavaScript runs", async () => {
  const html = await readFile("dist/index.html", "utf8");

  assert.match(html, /<title>[^<]+<\/title>/);

  assert.match(html, /<main>.*<h1>[^<]+<\/h1>.*<\/main>/s);
});

test("the project card leads to a static project page", async () => {
  const path = "/projects/piso-compartido-simulator/";

  const home = await readFile("dist/index.html", "utf8");

  assert.ok(home.includes(`href="${path}"`));

  const html = await readFile(`dist${path}index.html`, "utf8");

  assert.match(html, /<h1>Piso Compartido Simulator<\/h1>/);

  assert.match(html, /<meta name="description" content="[^"]+"/);

  assert.ok(html.includes('href="/#projects-title"'));
});