import { getBlogArticle } from "@/lib/blog-article";
import type { MetadataRoute } from "next";
import { blogArticles, researchOrder } from "@/lib/research";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return Promise.all(researchOrder.map(async slug => {
    const { seo, sourceFile } = blogArticles[slug];
    const { bodyHtml } = await getBlogArticle(sourceFile);
    const images = new Set([seo.image]);
    for (const match of bodyHtml.matchAll(/<img\b[^>]*?\ssrc=["'](\/assets\/[^"']+)["']/gi)) {
      images.add(match[1]);
    }
    return {
      url: absoluteUrl(seo.path),
      images: Array.from(images, absoluteUrl),
      lastModified: seo.dateModified ?? seo.datePublished,
    };
  }));
}
