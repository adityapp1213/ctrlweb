import { SiteShell } from "./site-shell";
import { ResearchNotes } from "./research-notes";
import Image from "next/image";
import { Film, Waitlist } from "./home-controls";
import { PredictiveWorldModels } from "@/components/predictive-world-models";
import { WorldActionModel } from "@/components/world-action-model";
import { ResearchTimeline } from "@/components/research-timeline";
import styles from "./home.module.css";

export const metadata = {
  title: "atom ctrl | a physical AI research lab",
  description: "We build thinking machines that can understand, reason, and learn from the world.",
  icons: { icon: "/assets/atom-mark-favicon.png" },
};

export default function Home() {
  return (
    <SiteShell>
      <h1>Intelligence embedded<br />in the <span>world.</span></h1>
      <Waitlist />
      <p className={styles.intro}>
        We build thinking machines<br />
        That can understand, reason, and learn from the world.
      </p>
      <Film />
      <PredictiveWorldModels />
      <WorldActionModel />
      <ResearchNotes />
      <section id="our-goals" aria-labelledby="mission-title">
        <h2 id="mission-title" className={styles.sectionTitle}>Our Mission</h2>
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
      <ResearchTimeline />
    </SiteShell>
  );
}
