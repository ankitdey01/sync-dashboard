import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("agent readiness routes negotiate Markdown and preserve the required headers", async () => {
  const proxy = await read("src/proxy.ts");
  const home = await read("src/app/agent-content/home/route.ts");
  const notFound = await read("src/app/agent-content/not-found/route.ts");

  assert.match(proxy, /MARKDOWN_ACCEPT = "text\/markdown"/);
  assert.match(proxy, /agent-content\/home/);
  assert.match(proxy, /agent-content\/not-found/);
  assert.match(home, /Content-Type.*text\/markdown/);
  assert.match(home, /Vary.*Accept/);
  assert.match(notFound, /status:\s*404/);
  assert.match(notFound, /Content-Type.*text\/markdown/);
});

test("agent resources are publicly discoverable", async () => {
  const [llms, sitemap, docs, robots] = await Promise.all([
    read("public/llms.txt"),
    read("src/app/sitemap.ts"),
    read("src/app/docs/page.tsx"),
    read("src/app/robots.ts"),
  ]);

  assert.match(llms, /## When to use Sync/);
  assert.match(llms, /https:\/\/thesyncmusic\.vercel\.app\/docs/);
  assert.match(sitemap, /\/about/);
  assert.match(sitemap, /\/contact/);
  assert.match(docs, /Sync Music Developer Guide/);
  assert.match(robots, /sitemap\.xml/);
});

test("external Discord destinations use Next HTTP redirects", async () => {
  const config = await read("next.config.ts");

  assert.match(config, /source:\s*"\/invite"/);
  assert.match(config, /source:\s*"\/support"/);
  assert.doesNotMatch(config, /meta.*refresh|location\.href/i);
});

test("homepage metadata and JSON-LD carry the agent-facing identity signals", async () => {
  const layout = await read("src/app/layout.tsx");

  assert.match(layout, /lang="en"/);
  assert.match(layout, /canonical: "\/"/);
  assert.match(layout, /type: "website"/);
  assert.match(layout, /"\/og-image\.png"/);
  assert.match(layout, /"@type": "SoftwareApplication"/);
  assert.match(layout, /"@type": "Organization"/);
  assert.match(layout, /"@type": "ContactPoint"/);
  assert.match(layout, /contactType: "customer support"/);
  assert.match(layout, /url: "https:\/\/thesyncmusic\.vercel\.app\/contact"/);
  assert.match(layout, /applicationCategory: "MusicApplication"/);
})
