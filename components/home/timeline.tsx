import Link from "next/link";
import shell from "@/components/site/shell.module.css";
import styles from "./timeline.module.css";

const stages = [
  {
    phase: "Earlier",
    title: "Project Monarch",
    text: "Monarch explored how models use memory to reason over time. That work led us to study how robots can predict the effects of their actions.",
    href: "/research/monarch",
    link: "Read about Monarch",
  },
  {
    phase: "Now",
    title: "WAM-0.1",
    text: "We’re developing our World Action Model in simulation, where we can compare what it predicts with what actually happens after each move.",
    href: "/research/wam-0-1-dataset",
    link: "Explore the dataset",
  },
  {
    phase: "Next",
    title: "Longer tasks",
    text: "We’ll test whether a robot can adapt its plan across different settings, even when an early move leaves an object somewhere unexpected.",
  },
  {
    phase: "Long term",
    title: "Real robots",
    text: "Our goal is to take what works in simulation and test it on physical robots, where a slight slip can change the rest of a task.",
  },
];

export function Timeline() {
  return (
    <section id="the-timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title" className={shell.sectionTitle}>Our Timeline</h2>
      <ol className={styles.timeline}>
        {stages.map(({ phase, title, text, href, link }, index) => (
          <li key={title}>
            <div className={styles.phase}>
              <span className={styles.progress} aria-hidden="true">
                {stages.map((stage, step) => (
                  <span key={stage.title} data-filled={step <= index} />
                ))}
              </span>
              {phase}
            </div>
            <h3>{title}</h3>
            <div>
              <p>{text}</p>
              {href && <Link href={href}>{link}<span className="link-arrow" aria-hidden="true"> ↗</span></Link>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
