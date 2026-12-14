import Image from "next/image";
import Link from "next/link";
import shell from "@/components/site/shell.module.css";
import styles from "./wam.module.css";

export function WorldActionModel() {
  return (
    <section id="world-action-model" aria-labelledby="wam-title">
      <h2 id="wam-title" className={shell.sectionTitle}>
        World Action Model
        <span className={styles.name}>WAM-0.1</span>
      </h2>
      <div className={styles.content}>
        <div className={styles.sequence}>
          {[0, 1].map((half) => (
            <Image
              key={half}
              src="/assets/research/wam-0-1/panda-action-sequence.png"
              width={2048}
              height={512}
              sizes="(max-width: 700px) 176vw, 82vw"
              alt={half === 0 ? "Four frames from WAM-0.1 showing a Panda robot moving an object across a simulated tabletop." : ""}
            />
          ))}
        </div>
        <div className={styles.intro}>
          <h3>Learning how actions<br />change the world.</h3>
          <div>
            <p>
              We’re developing WAM-0.1 to predict how a robot’s actions will change
              its surroundings. It uses what the robot sees, the position of its
              arm and gripper, and the movement it’s considering.
            </p>
            <p>
              With H-JEPA, we model change at two scales, from the effect of a
              single movement to the outcome of a sequence of actions.
            </p>
            <Link href="/research/wam-0-1-dataset">
              Explore the WAM-0.1 dataset<span className="link-arrow" aria-hidden="true"> ↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
