import { SiteShell } from "@/components/site/shell";
import styles from "./policy.module.css";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell page="legal">
      <article className={styles.policy}>
        {children}
      </article>
    </SiteShell>
  );
}
