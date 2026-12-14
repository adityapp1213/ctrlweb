import Image from "next/image";
import Link from "next/link";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { SiteShell } from "../site-shell";
import home from "../home.module.css";

import styles from "./about.module.css";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...createPageMetadata({
    path: "/about",
    title: "About Us | Atom Ctrl",
    description: "Meet Aditya Prasad Panigrahi and Anjali Panigrahi and learn how Atom Ctrl grew from a machine learning blog into a lab researching World Action Models for robots.",
  }),
};

const team = [
  {
    name: "Aditya Prasad Panigrahi",
    role: "Founder",
    portrait: "/assets/aditya-mono.webp",
    profile: "https://www.linkedin.com/in/aditya-prasad-panigrahi/",
    bio: "Aditya Prasad Panigrahi started the blog and leads the research. He’s currently building WAM-0.1 and the dataset used to train it.",
  },
  {
    name: "Anjali Panigrahi",
    role: "Adviser",
    portrait: "/assets/anjali-mono.webp",
    profile: "https://www.linkedin.com/in/anjali-panigrahi",
    bio: "Anjali has advised her brother Aditya Prasad Panigrahi since the beginning. She encouraged him to pursue his own research, especially when he doubted he could.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell page="about">
      <section className={styles.story} aria-labelledby="origin">
        <header className={styles.opening}>
          <h1 id="origin">Atom started<br />as <span>a blog.</span></h1>
          <Image src="/assets/about-trees.png" alt="" width={1129} height={752}
            unoptimized preload />
        </header>
        <div className={styles.letter}>
          <p>Hey, I’m Aditya Prasad Panigrahi. I’m 18 and I’m from Jypore, a small town in Odisha, India. I’m currently in Vijayawada, studying for a Bachelor of Engineering in the Internet of Things (IoT).</p>
          <p>I’ve been building things since I was five. Writing about them came a little later.</p>
          <p>In late 2025, I started Atom Technologies at <a href="https://atomtechnologies.org">atomtechnologies.org</a>. Back then, it was just a blog where I shared my machine learning projects and wrote guides. I figured if I could explain something to someone else, I probably understood it.</p>
          <p>Sometimes I’d get halfway through a sentence and realize I didn’t.</p>
          <p>So I kept building things and writing about them. AI agents, language models, <Link href="/research/scaling-synthetic-data">synthetic datasets</Link>. At some point I got curious about <Link href="/research/monarch">how models remember things</Link>.</p>
          <p>When we got into robotics, we renamed it Atom Control (Atom Ctrl for short). “Control” comes from figuring out how a robot chooses its next move and actually makes it.</p>
          <p>And now I spend a lot of time thinking about a cup.</p>
          <p>If a robot closes its gripper around a cup and lifts its arm, can it tell ahead of time whether the cup will come with it?</p>
          <p>That’s one of the questions we’re testing in simulation with <Link href="/research/wam-0-1-dataset">WAM-0.1</Link>, our World Action Model. We let the model predict what’ll happen, try the move, then see what it got wrong.</p>
          <p>Eventually, we plan to build robots specifically for homes. I’d love to be able to say “clear the table” and have a robot figure out the rest. Maybe there’s still tea in the cup. Maybe someone’s left their phone under a napkin. And where do you put the dishes if the sink’s already full?</p>
          <p>That’s what makes homes so interesting to me. Even in the same kitchen, clearing the table is a slightly different job every morning.</p>
          <p>Anyway, <Link href="/research">the blog’s still here</Link>.</p>
        </div>
      </section>
      <section aria-labelledby="team">
        <h2 className={home.sectionTitle} id="team">Our team</h2>
        <div className={styles.team}>
          {team.map(person => (
            <article key={person.name}>
              <Image src={person.portrait} width={500} height={500} alt="" unoptimized />
              <h3><a href={person.profile}>{person.name} <span aria-hidden="true">↗</span></a></h3>
              <p>{person.role}</p>
              <p>{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.thanks} aria-labelledby="thanks">
        <h2 id="thanks">A special thanks to Supriya Nayak</h2>
        <p>
          Supriya, thanks for designing this site with me and going through
          every version, even the ones I was pretty sure were “final.”
          I’m glad we made this together.
        </p>
      </section>
    </SiteShell>
  );
}
