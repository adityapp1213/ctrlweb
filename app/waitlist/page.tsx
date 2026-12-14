import Link from "next/link";
import { GeistPixelCircle } from "geist/font/pixel";
import { Signup } from "./signup";
import styles from "./page.module.css";

export const metadata = {
  title: "Join the waitlist · Atom Ctrl",
  description: "Get early access to WAM-0.1, Atom Ctrl’s world action model for robotics.",
  alternates: { canonical: "/waitlist" },
  openGraph: { images: ["/waitlist.png"] },
};

export default function WaitlistPage() {
  return (
    <main className={styles.page}>
      <div className={styles.panel}>
        <Link href="/" aria-label="Atom home" className={GeistPixelCircle.className}>atom</Link>
        <Signup />
        <Link href="/">Back to home</Link>
      </div>
      <Link href="/" className={styles.art} aria-label="Atom Ctrl home">
        <span className={GeistPixelCircle.className}>atom ctrl</span>
      </Link>
    </main>
  );
}
