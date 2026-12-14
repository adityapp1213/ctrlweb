"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePanelIndex } from "../use-panel-index";
import guide from "../research-guide.module.css";
import styles from "./research.module.css";

type Article = {
  id: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
};

export function ArticleIndex({ articles }: { articles: Article[] }) {
  const { panels, active } = usePanelIndex();
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  return (
    <div className={guide.layout}>
      <nav aria-label="Research index">
        {articles.map(({ id, title, summary, href }, index) => (
          <div key={id} aria-current={active === index ? "location" : undefined}>
            <a href={`#${id}`} aria-label={`Jump to ${title}`}><span>{index + 1}</span></a>
            <Link className={styles.title} data-image-hover={hoveredImage === id || undefined} href={href}>{title}</Link>
            {active === index && <small className={styles.description}>{summary}</small>}
          </div>
        ))}
      </nav>
      <div ref={panels} className={styles.articles}>
        {articles.map(({ id, title, summary, image, alt, href }, index) => (
          <article id={id} key={id}>
            <Link href={href} aria-label={title}
              onMouseEnter={() => setHoveredImage(id)}
              onMouseLeave={() => setHoveredImage(null)}>
              <Image src={image} alt={alt} width={1200} height={675}
                sizes="(max-width: 960px) 88vw, 38vw" />
            </Link>
            <h2><span>{index + 1}</span><Link className={styles.title} href={href}>{title}</Link></h2>
            <p>{summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
