import Link from "next/link";
import topics from "./topics.json";
import home from "./home.module.css";
import styles from "./research-notes.module.css";

export function ResearchNotes() {
  return (
    <section aria-labelledby="guide-heading">
      <h2 id="guide-heading" className={home.sectionTitle}>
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
