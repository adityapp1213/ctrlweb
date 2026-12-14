import { blogArticles, researchOrder } from "@/lib/research";
import { SiteShell } from "../site-shell";
import { ArticleIndex } from "./article-index";
import styles from "./research.module.css";

export const metadata = {
  title: "Research | atom ctrl",
  description: "Explore Atom Ctrl’s research on robotics, world action models, multimodal reasoning and synthetic training data.",
};

export default function ResearchPage() {
  const articles = researchOrder.map((id) => {
    const { label, summary, heroImageSrc, seo } = blogArticles[id];
    return { id, title: label, summary, image: heroImageSrc, href: seo.path };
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
