const assert = require("node:assert/strict");
const fs = require("node:fs");
const { test } = require("node:test");
const { loadTypeScript } = require("./load-typescript.cjs");
const { SITE_URL, createArticleMetadata, createArticleJsonLd } = loadTypeScript("lib/seo.ts");
const { blogArticles, researchOrder } = loadTypeScript("lib/research.ts");
const sitemap = loadTypeScript("app/research/sitemap.ts").default;
const robots = loadTypeScript("app/robots.ts").default;

test("robots advertises only the live sitemaps and every article has a canonical image entry", async () => {
  assert.deepEqual(robots().sitemap, [SITE_URL + "/sitemap.xml", SITE_URL + "/research/sitemap.xml"]);
  const pages = await sitemap();
  assert.equal(pages.length, researchOrder.length);
  for (const slug of researchOrder) {
    const { seo } = blogArticles[slug];
    const meta = createArticleMetadata(seo);
    const entry = pages.find(page => page.url === meta.alternates.canonical);
    assert.ok(entry.images.includes(SITE_URL + seo.image));
    for (const url of entry.images) assert.ok(fs.existsSync("public" + new URL(url).pathname));
    assert.ok(fs.existsSync("public" + seo.image));
    assert.equal(meta.openGraph.images[0].url, SITE_URL + seo.image);
    assert.equal(meta.twitter.images[0].url, meta.openGraph.images[0].url);
    const schema = createArticleJsonLd(seo);
    assert.equal(schema.author.url, SITE_URL + "/about#aditya");
    assert.equal(schema.publisher["@id"], SITE_URL + "/#organization");
  }
});

// Run after next build to verify the actual output served to crawlers.
test("built pages have working links, section references and distinct social cards", {
  skip: !fs.existsSync(".next/server/app/sitemap.xml.body"),
}, () => {
  const read = file => fs.readFileSync(".next/server/app/" + file, "utf8");
  const page = url => read((url.pathname.slice(1) || "index") + ".html");
  const cards = new Set();
  const pages = new Set();
  for (const map of robots().sitemap) {
    const xml = read(new URL(map).pathname.slice(1) + ".body");
    for (const [, href] of xml.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
      const path = new URL(href).pathname.replace(/^\/_next\//, "/");
      assert.ok(fs.existsSync((path.startsWith("/static/") ? ".next" : "public") + path), href);
    }
    for (const [, href] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
      const html = page(new URL(href));
      assert.ok(!pages.has(href));
      pages.add(href);
      assert.equal(html.match(/<h1[ >]/g)?.length, 1, href);
      assert.ok(!html.includes('name="robots" content="noindex'), href);
      const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
      assert.equal(new URL(canonical).href, href);
      const card = html.match(/property="og:image" content="([^"]+)"/)?.[1];
      assert.ok(html.includes('name="twitter:image" content="' + card + '"'), href);
      assert.ok(!cards.has(card));
      cards.add(card);
      const entry = xml.split("<url>").find(item => item.includes("<loc>" + href + "</loc>"));
      assert.ok(entry.includes("<image:loc>" + card + "</image:loc>"), href);
      if (href === SITE_URL + "/") assert.equal(card, SITE_URL + "/assets/home.png");
      function checkLink(link) {
        const url = new URL(link, href);
        if (url.origin !== SITE_URL) return;
        const target = page(url);
        if (url.hash) assert.ok(target.includes('id="' + url.hash.slice(1) + '"'), url.href);
      }
      for (const [, link] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) checkLink(link);
      for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
        for (const node of JSON.parse(json)["@graph"] ?? []) {
          for (const section of node.hasPart ?? []) checkLink(section.url);
        }
      }
    }
  }
  for (const path of ["/privacy-policy", "/cookie-policy"]) {
    assert.ok(pages.has(SITE_URL + path));
    assert.ok(read("index.html").includes('href="' + path + '"'));
  }
  assert.equal(pages.size, researchOrder.length + 6);
});
