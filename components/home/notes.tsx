import Link from "next/link";
import topics from "@/content/topics.json";
import shell from "@/components/site/shell.module.css";
import styles from "./notes.module.css";

export function Notes() {
  return (
    <section aria-labelledby="guide-heading">
      <h2 id="guide-heading" className={shell.sectionTitle}>
        How robots learn to predict<br />what happens next
      </h2>
      <ol className={styles.notes} type="a">
        {topics.map(({ id, title, summary, body, url, link }) => (
          <li key={id} id={id}>
            <h3>{title}</h3>
            <div className={styles.entry}>
              <div>
                <p className={styles.summary}>{summary}</p>
                <p>{body}</p>
                {url && link && <Link href={url}>{link}</Link>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
