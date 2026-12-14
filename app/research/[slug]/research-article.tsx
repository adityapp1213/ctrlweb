import Image from "next/image";
import parse, { domToReact, Element, htmlToDOM, type DOMNode } from "html-react-parser";
import type { BlogConfig } from "@/lib/research";
import type { BlogArticle } from "@/lib/blog-article";
import styles from "./article.module.css";

type Chapter = { id?: string; text: DOMNode[]; media: DOMNode[] };

// Some sources use section wrappers, others use consecutive h2 headings.
function chapters(html: string) {
  const rows: Chapter[] = [];
  function collect(nodes: DOMNode[], id?: string) {
    let row: Chapter | undefined;
    for (const node of nodes) {
      if (!(node instanceof Element) || node.name === "hr") continue;
      if (node.name === "section" || node.attribs.class === "article-body") {
        collect(node.children as DOMNode[], node.attribs.id);
        row = undefined;
        continue;
      }
      if (!row || node.name === "h2") {
        row = { id, text: [], media: [] };
        rows.push(row);
        id = undefined;
      }
      if (node.name === "figure" || node.attribs.class === "diagram-wrap") {
        row.media.push(node);
      } else {
        row.text.push(node);
      }
    }
  }
  collect(htmlToDOM(html));
  return rows;
}

export function ResearchArticle({ config, article }: { config: BlogConfig; article: BlogArticle }) {
  return (
    <article className={styles.article} id="research-article">
      <header className={styles.row} id="introduction">
        <Image src={config.heroImageSrc} alt={config.heroImageAlt} width={1600} height={900}
          sizes="(max-width: 960px) 88vw, 40vw" preload />
        <div>
          <h1>{parse(article.titleHtml)}</h1>
          <p className={styles.meta}>{article.heroMeta.join(" · ")}</p>
          <p>{parse(article.ledeHtml)}</p>
          {config.highlights?.map(item => (
            <p key={item.title}><strong>{item.title}</strong><br />{item.description}</p>
          ))}
        </div>
      </header>
      {chapters(article.bodyHtml).map(({ id, text, media }, index) => (
        <div className={styles.row} key={index} id={id}>
          <div className={styles.media}>{domToReact(media)}</div>
          <div className={styles.copy}>{domToReact(text)}</div>
        </div>
      ))}
      {article.references.length > 0 && (
        <section className={styles.references}>
          <h2 id="references-title">References</h2>
          {article.references.map(ref => (
            <div id={ref.id} key={ref.id}><span>{ref.number}</span><span>{parse(ref.html)}</span></div>
          ))}
        </section>
      )}
    </article>
  );
}
