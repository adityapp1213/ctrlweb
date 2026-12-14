import Image from "next/image";
import shell from "../site/shell.module.css";
import styles from "./why.module.css";

const capabilities = [
  { title: "Understand", description: "How the physical world works.", image: "/assets/cards/understand.png" },
  { title: "Predict", description: "Calculate the likely outcomes of an action in advance.", image: "/assets/cards/predict-birds.png" },
  { title: "Plan", description: "Choose the next step and plan for longer tasks.", image: "/assets/cards/plan.png" },
];

export function WhyModels() {
  return (
    <section className={styles.capabilities} aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className={shell.sectionTitle}>
        Why Predictive World Models?
      </h2>
      <div className={styles.modelImage}>
        <Image
          src="/assets/cards/why-motion.png"
          alt=""
          width={736}
          height={920}
          sizes="(max-width: 700px) 88vw, (min-width: 1800px) 688px, 39vw"
        />
      </div>
      <div className={styles.cards}>
        <div className={styles.modelIntro}>
          Predictive world models<br />that enable robots to:
        </div>
        {capabilities.map(({ title, description, image }) => (
          <article key={title}>
            <div className={styles.artwork}>
              <Image src={image} alt="" fill sizes="(max-width: 700px) 90vw, 48vw" />
            </div>
            <header>
              <h3>{title}</h3>
              <p>{description}</p>
            </header>
          </article>
        ))}
      </div>
    </section>
  );
}
