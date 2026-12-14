"use client";

import { usePanelIndex } from "./use-panel-index";
import topics from "./topics.json";
import styles from "./research-guide.module.css";
import home from "./home.module.css";

// Each run is [row, first column, width] in the panel's top edge.
const edges = [
  [
    [1, 4, 1], [1, 15, 2], [1, 22, 1],
    [2, 1, 2], [2, 9, 1], [2, 14, 1], [2, 17, 1], [2, 24, 3],
    [3, 2, 3], [3, 7, 4], [3, 13, 4], [3, 20, 2], [3, 24, 1],
    [4, 1, 3], [4, 5, 3], [4, 10, 5], [4, 16, 3], [4, 21, 6],
    [5, 1, 8], [5, 10, 9], [5, 20, 3], [5, 24, 3],
  ],
  [
    [1, 2, 2], [1, 8, 1], [1, 19, 1], [1, 25, 2],
    [2, 1, 2], [2, 4, 2], [2, 11, 1], [2, 16, 2], [2, 22, 1], [2, 25, 1],
    [3, 1, 6], [3, 9, 3], [3, 14, 1], [3, 18, 1], [3, 21, 5],
    [4, 1, 4], [4, 6, 4], [4, 11, 1], [4, 13, 4], [4, 18, 5], [4, 24, 3],
    [5, 1, 12], [5, 14, 2], [5, 17, 10],
  ],
  [
    [1, 1, 4], [1, 7, 1], [1, 11, 4], [1, 17, 2], [1, 23, 1],
    [2, 1, 2], [2, 5, 8], [2, 14, 6], [2, 22, 1], [2, 25, 2],
    [3, 1, 7], [3, 9, 9], [3, 19, 3], [3, 23, 4],
    [4, 1, 3], [4, 5, 15], [4, 21, 6],
    [5, 1, 14], [5, 16, 11],
  ],
];

// Continue the top grid with five rows of cutouts, measured from either side.
// Fixed patterns keep the pixels stable as the active topic changes.
const cutouts = [
  [[0, 23], [1, 24], [2, 26], [0, 25], [1, 26]],
  [[2, 25], [0, 23], [1, 26], [3, 25], [0, 26]],
  [[1, 26], [0, 24], [3, 25], [1, 26], [0, 25]],
  [[0, 23], [2, 26], [1, 25], [0, 24], [0, 26]],
  [[3, 26], [1, 25], [0, 23], [2, 26], [0, 25]],
  [[1, 24], [2, 25], [0, 26], [1, 23], [0, 26]],
  [[0, 25], [3, 26], [2, 24], [1, 25], [0, 26]],
  [[2, 26], [1, 23], [0, 24], [2, 26], [0, 25]],
];

export function ResearchGuide() {
  const { panels, active } = usePanelIndex();

  return (
    <section className={styles.guide} aria-labelledby="guide-heading">
      <h2 id="guide-heading" className={home.sectionTitle}>How robots learn to predict<br />what happens next</h2>
      <div className={styles.layout}>
        <nav aria-label="Research topics">
          {topics.map(({ id, title }, index) => (
            <a key={id} href={`#${id}`} aria-current={active === index ? "location" : undefined}>
              <span>{index + 1}</span>{title}
            </a>
          ))}
        </nav>
        <div className={styles.panels} ref={panels}>
          {topics.map(({ id, title, summary, body, url, link }, index) => (
            <article id={id} key={id}>
              <div className={styles.edge} aria-hidden="true">
                {edges[index % edges.length].map(([row, start, width]) => (
                  <span key={row * 26 + start} style={{ gridRow: row, gridColumn: start + " / span " + width }} />
                ))}
                {cutouts[index % cutouts.length].map(([left, right], row) => (
                  <span key={row} style={{ gridRow: row + 6, gridColumn: `${left + 1} / ${right + 1}` }}>
                    {left === 3 && <i className={styles.leftPixel} />}
                    {right === 23 && <i className={styles.rightPixel} />}
                  </span>
                ))}
              </div>
              <h3><span>{index + 1}</span>{title}</h3>
              <div>
                <p className={styles.summary}>{summary}</p>
                <p>{body}</p>
                {url && <a href={url}>{link}</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
