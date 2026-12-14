import Image from "next/image";
import shell from "../site/shell.module.css";
import styles from "./mission.module.css";

export function Mission() {
  return (
    <section id="our-goals" aria-labelledby="mission-title">
      <h2 id="mission-title" className={shell.sectionTitle}>Our Mission</h2>
      <div className={styles.goal}>
        <p className={styles.goalCopy}>
          We want robots to predict what an action will do, notice when a plan is
          going wrong, and recover without starting over. Our long-term goals
          are to scale up defense technology and build robots for the home.
          <br /><br />
          At home, that could mean clearing the table, even when nothing is
          where it was yesterday.
        </p>
        <Image
          src="/assets/goal-horse.png"
          alt="A horse in motion, its silhouette blurred against a light background"
          width={815}
          height={1018}
          sizes="(max-width: 960px) min(88vw, 720px), 41vw"
        />
      </div>
    </section>
  );
}
