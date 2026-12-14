import { notFound } from "next/navigation";
import { getBlogArticle } from "@/lib/article";
import { getBlogConfig, researchOrder } from "@/lib/research";
import { createArticleJsonLd, createArticleMetadata, serializeJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/site/shell";
import { ResearchArticle } from "@/components/research/article";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return researchOrder.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const config = getBlogConfig((await params).slug) ?? notFound();
  return createArticleMetadata(config.seo);
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const config = getBlogConfig(slug) ?? notFound();
  const article = await getBlogArticle(config.sourceFile);
  return (
    <SiteShell page="research" slug={slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeJsonLd(createArticleJsonLd(config.seo)),
      }} />
      <ResearchArticle config={config} article={article} />
    </SiteShell>
  );
}
