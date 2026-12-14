import { readFile } from "node:fs/promises";
import { join } from "node:path";

type ReferenceItem = {
  id: string;
  number: string;
  html: string;
};

export type BlogArticle = {
  titleHtml: string;
  ledeHtml: string;
  heroMeta: string[];
  bodyHtml: string;
  references: ReferenceItem[];
};

function extractSingle(html: string, pattern: RegExp, fallback = "") {
  return html.match(pattern)?.[1]?.trim() ?? fallback;
}

function extractFirstMatch(html: string, patterns: RegExp[], fallback = "") {
  for (const pattern of patterns) {
    const match = html.match(pattern)?.[1]?.trim();

    if (match) {
      return match;
    }
  }

  return fallback;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeHtml(html: string) {
  return html
    .replace(/Â·/g, "·")
    .replace(/â€¦/g, "…")
    .replace(/â€“/g, "–")
    .replace(/â€”/g, "—")
    .replace(/â†’/g, "→")
    .replace(/Ã—/g, "×")
    .replace(/Â/g, "");
}

export async function getBlogArticle(sourceFile: string): Promise<BlogArticle> {
  const sourcePath = join(process.cwd(), "content", sourceFile);
  const html = normalizeHtml(await readFile(sourcePath, "utf8"));
  const articleInner = extractSingle(html, /<article>([\s\S]*?)<\/article>/);
  const heroInner = extractFirstMatch(
    articleInner,
    [
      /<header class="hero">([\s\S]*?)<\/header>/,
      /<div class="hero">([\s\S]*?)<\/div>\s*<!--/,
    ],
  );
  const sourcesInner = extractFirstMatch(
    articleInner,
    [
      /<section class="sources">([\s\S]*?)<\/section>/,
      /<div class="sources">([\s\S]*?)<\/div>\s*$/,
    ],
  );

  const titleHtml = extractSingle(heroInner, /<h1>([\s\S]*?)<\/h1>/);
  const ledeHtml = extractSingle(heroInner, /<p class="lede">([\s\S]*?)<\/p>/);
  const heroMeta = [...heroInner.matchAll(/<span>([\s\S]*?)<\/span>/g)].map((match) =>
    match[1].trim(),
  );

  const seenIds = new Set<string>(["introduction"]);

  let bodyHtml = articleInner
    .replace(/<header class="hero">[\s\S]*?<\/header>/, "")
    .replace(/<div class="hero">[\s\S]*?<\/div>\s*<!--/, "<!--")
    .replace(/<nav class="toc"[\s\S]*?<\/nav>/, "")
    .replace(/<section class="sources">[\s\S]*?<\/section>/, "")
    .replace(/<div class="sources">[\s\S]*?<\/div>\s*$/, "");

  bodyHtml = bodyHtml.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, rawHeading) => {
    const cleanLabel = rawHeading.replace(/<[^>]+>/g, "").trim();
    let id = slugify(cleanLabel);

    while (seenIds.has(id)) {
      id = `${id}-section`;
    }

    seenIds.add(id);

    return `<h2 id="${id}">${rawHeading}</h2>`;
  });

  bodyHtml = bodyHtml.replace(/<a /g, '<a rel="noopener noreferrer" ');

  const references: ReferenceItem[] = [
    ...sourcesInner.matchAll(
      /<li>\s*<span class="source-num">(.*?)<\/span>\s*<span>([\s\S]*?)<\/span>\s*<\/li>/g,
    ),
  ].map((match, index) => ({
    id: `reference-${index + 1}`,
    number: match[1].trim(),
    html: match[2].trim(),
  }));

  return {
    titleHtml,
    ledeHtml,
    heroMeta,
    bodyHtml,
    references,
  };
}
