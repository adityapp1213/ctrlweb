import { SiteSchema } from "./site-schema";
import Link from "next/link";
import { GeistPixelCircle } from "geist/font/pixel";
import { HomeFaq } from "@/components/home-faq";
import { SimpleSiteCta } from "@/components/simple-site-cta";
import { SimpleSiteFooter } from "@/components/simple-site-footer";
import styles from "./home.module.css";
import { Navigation, WaitlistButton } from "./home-controls";

export function SiteShell({ children, page = "home", slug }: {
  children: React.ReactNode;
  slug?: string;
  page?: "home" | "research" | "about" | "deicida";
}) {
  const interior = page !== "home";
  return (
    <div className={`simple-site-stack ${styles.stack}`} data-page={page}>
      <main id="main" className={styles.home} data-interior={interior || undefined}>
        <header className={styles.header}>
          <Link href="/" className={GeistPixelCircle.className} aria-label="atom home">
            atom
          </Link>
          <Navigation>
            <Link href="/research" aria-current={page === "research" ? "page" : undefined}>Research</Link>
            <Link href="/about" aria-current={page === "about" ? "page" : undefined}>About Us</Link>
            <Link href="/deicida" aria-current={page === "deicida" ? "page" : undefined}>Deicida</Link>
          </Navigation>
        </header>
        <SiteSchema page={page} slug={slug} />
        {children}
        <HomeFaq page={page} />
        <SimpleSiteCta />
        <div className={styles.footerDetails}>
          <div>
            <h2>Join the waitlist to get earlier access to the model.</h2>
            {interior ? <Link href="/#waitlist-email">Join waitlist</Link> : <WaitlistButton />}
          </div>
          <nav aria-label="Footer navigation">
            <h3>Navigation</h3>
            <Link href="/">Ctrl</Link>
            <Link href="/research">Research</Link>
            <Link href="/about">About Us</Link>
            <Link href="/deicida">Deicida</Link>
          </nav>
          <nav aria-label="Founder’s social profiles">
            <h3>Socials</h3>
            <a href="https://www.instagram.com/why.adi_tya">Instagram</a>
            <a href="https://github.com/adityapp1213">GitHub</a>
            <a href="https://www.linkedin.com/in/aditya-prasad-panigrahi/">LinkedIn</a>
          </nav>
          <nav aria-label="Legal inquiries">
            <h3>Legal</h3>
            <a href="mailto:aditya@atomctrl.com?subject=Privacy%20Policy">Privacy Policy</a>
            <a href="mailto:aditya@atomctrl.com?subject=Cookie%20Policy">Cookie Policy</a>
          </nav>
          <p>Co-designed by Aditya Prasad Panigrahi and Supriya Nayak<br />© 2026 Atom Ctrl. All rights reserved.</p>
        </div>
      </main>
      <div className={styles.reveal}>
        <SimpleSiteFooter reveal markOnly />
      </div>
    </div>
  );
}
