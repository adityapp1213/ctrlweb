import { createPageMetadata, SITE_DESCRIPTION } from "@/lib/seo";
import { SiteShell } from "@/components/site/shell";
import { Notes } from "@/components/home/notes";
import { Mission } from "@/components/home/mission";
import { Film } from "@/components/home/film";
import { Intro } from "@/components/home/intro";
import { Waitlist } from "@/components/site/waitlist";
import { WhyModels } from "@/components/home/why";
import { WorldActionModel } from "@/components/home/wam";
import { Timeline } from "@/components/home/timeline";
import styles from "@/components/site/shell.module.css";

export const metadata = createPageMetadata({
  path: "/",
  image: "/assets/home.png",
  title: "Atom Ctrl | Predictive world models for robotics",
  description: SITE_DESCRIPTION,
});

export default function Home() {
  return (
    <SiteShell>
      <Intro />
      <h1>Intelligence embedded<br />in the <span>world.</span></h1>
      <Waitlist />
      <p className={styles.intro}>
        We build thinking machines<br />
        That can understand, reason, and learn from the world.
      </p>
      <Film />
      <WhyModels />
      <WorldActionModel />
      <Notes />
      <Mission />
      <Timeline />
    </SiteShell>
  );
}
