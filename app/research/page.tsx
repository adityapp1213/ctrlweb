import { createPageMetadata } from "@/lib/seo";
import { blogArticles, researchOrder } from "@/lib/research";
import { SiteShell } from "../site-shell";
import { ArticleIndex } from "./article-index";
import styles from "./research.module.css";

export const metadata = createPageMetadata({
  path: "/research",
  title: "Robotics and AI research | Atom Ctrl",
  description: "Read our research on robot learning, the WAM-0.1 dataset, multimodal memory and synthetic data.",
});

export default function ResearchPage() {
  const articles = researchOrder.map((id) => {
    const { label, summary, heroImageSrc, heroImageAlt, seo } = blogArticles[id];
    return { id, title: label, summary, image: heroImageSrc, alt: heroImageAlt, href: seo.path };
  });

  return (
    <SiteShell page="research">
      <div className={styles.library}>
        <h1>Research</h1>
        <ArticleIndex articles={articles} />
      </div>
    </SiteShell>
  );
}
