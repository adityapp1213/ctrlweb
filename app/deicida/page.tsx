import Link from "next/link";
import Image from "next/image";
import terrain from "./art/terrain.png";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { SiteShell } from "../site-shell";
import notes from "../research-notes.module.css";
import styles from "./deicida.module.css";
import { Pronunciation } from "./pronunciation";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...createPageMetadata({
    path: "/deicida",
    title: "Initiative Deicida | Atom Ctrl",
    description: "Could a machine surpass the limits of human intelligence in the physical world? Initiative Deicida explores that question through robotics and predictive world models.",
  }),
};

type ResearchNote = {
  title: string;
  question: string;
  paragraphs: string[];
  link?: { href: string; label: string };
};

const mapping: ResearchNote[] = [
  {
    title: "Reconstructing a room",
    question: "What does the camera miss?",
    paragraphs: [
      "A camera can show the pattern on a cup. A LiDAR scan supplies distances to points on its surface. GoSim is our working name for a system that would combine those observations into a local 3D map.",
      "As the robot moves, it needs to estimate its own position while building the map. This is simultaneous localization and mapping, or SLAM. A small error in the camera’s position can make one cup appear twice.",
    ],
  },
  {
    title: "Representing detail at different scales",
    question: "How much of the kitchen needs to be in focus?",
    paragraphs: [
      "We’re exploring hierarchical 3D Gaussian splatting. Picture a scene made of overlapping, translucent ellipsoids. Each has a position, shape, opacity and appearance. Together they can render the room from a new viewpoint.",
      "A coarse level could describe the counters and floor. Finer levels could preserve the curve of a handle. We’d like to find out how much detail a robot can keep on its own hardware and where it needs a fresh observation.",
    ],
  },
  {
    title: "Training GoSim",
    question: "Can a convincing reconstruction still be wrong?",
    paragraphs: [
      "We’d fit a scene using camera views and LiDAR measurements recorded from known positions. We’d compare rendered images with the camera frames and predicted depths with measured distances wherever reliable returns exist.",
      "Then we’d check the reconstruction from positions left out of training. A handle might look right from the front but sit too close to the cup for a gripper to fit. That geometric error matters even if the image looks convincing.",
    ],
  },
];

const learning: ResearchNote[] = [
  {
    title: "Learning what changes",
    question: "Which differences matter to a robot?",
    paragraphs: [
      "A shadow crosses the table. A cup slides toward the edge. Both change the image, but only one changes where the robot should reach.",
      "In a Joint Embedding Predictive Architecture (JEPA), the prediction target is a learned description of an observation. We’d pair a clean camera sequence with a version affected by blur, noise or partial masking. A predictor would use the degraded view to estimate the representation a separate target encoder produces from the clean view.",
      "The harder test is predicting a future state given a proposed action. We’d check whether the model can ignore a change in lighting while still registering a small slip in the gripper.",
    ],
  },
  {
    title: "Connecting plans to movement",
    question: "What does “clear the table” mean to a motor?",
    paragraphs: [
      "A language model could help interpret the request. A hierarchical world model would then compare possible sequences of actions. At the longer timescale, the next useful state might be a cup held securely above the table.",
      "At a shorter timescale, the model would consider the arm’s position, the gripper opening and the latest camera observations. A controller could use those predictions to adjust the reach. If the cup shifts, the robot needs to revise the plan before lifting.",
    ],
    link: { href: "/research/wam-0-1-dataset", label: "Explore the WAM-0.1 dataset" },
  },
  {
    title: "Rehearsing while idle",
    question: "Can a robot learn from a move it never made?",
    paragraphs: [
      "We call this idea dreaming. Between tasks, a robot could revisit a recorded moment and use its world model to imagine how a different grip might have changed the outcome.",
      "There’s a catch. A model can repeat its own mistakes in every imagined attempt. The test is whether rehearsal improves performance on new, real observations. Until we can show that, a thousand imagined successes are still just predictions.",
    ],
  },
];

export default function DeicidaPage() {
  return (
    <SiteShell page="deicida">
      <div className={styles.layout}>
        <header className={styles.definition}>
          <h1 id="word" lang="es" aria-label="Deicida">dei·ci·da</h1>
          <div className={styles.sounds}>
            <Pronunciation />
            <span lang="es">/ deiˈsida, deiˈθida /</span>
          </div>
          <p className={styles.part}>noun</p>
          <p className={styles.forms}>
            <span><strong lang="es">deicida</strong> (noun)</span>
            {" · "}
            <span><strong lang="es">deicidas</strong> (plural noun)</span>
          </p>
          <ol>
            <li>
              the killer of a god.
              <p className={styles.examples} lang="en">
                “In the myth, the hero becomes a deicida.” · “The gods feared the deicidas.”
              </p>
            </li>
          </ol>
        </header>
        <section className={styles.research} aria-labelledby="initiative">
          <Image src={terrain} alt="Green and purple terrain traced by a cloud of colored points." sizes="(max-width: 960px) 88vw, 38vw" />
          <div className={styles.copy}>
            <div className={styles.intro}>
              <h2 id="initiative">Initiative Deicida</h2>
              <p>Could we build a machine more capable, more powerful, and far more intelligent than any human has ever been or could ever be?</p>
              <p>We call this initiative Deicida because it takes a strange possibility seriously. We might be able to create a mind whose limits we can’t even imagine.</p>
              <p>Now give that mind a body.</p>
              <p>Put a cup on the kitchen table, turn the handle away from the camera and ask the machine to pick it up. How does it know where to reach? What if the cup starts to slip?</p>
              <p>We’d like to find out whether a machine could spend the night rehearsing that one difficult moment and wake up better at handling a cup it’s never seen.</p>
            </div>
            <ol className={notes.notes} type="a">
              {[...mapping, ...learning].map(item => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <div className={notes.entry}>
                    <p className={notes.summary}>{item.question}</p>
                    {item.paragraphs.map(text => <p key={text}>{text}</p>)}
                    {item.link && <Link href={item.link.href}>{item.link.label}</Link>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
