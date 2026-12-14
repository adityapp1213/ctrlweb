import { SiteSchema } from "./schema";
import Link from "next/link";
import { GeistPixelCircle } from "geist/font/pixel";
import { Faq } from "./faq";
import { Contact } from "./contact";
import { Footer } from "./footer";
import styles from "./shell.module.css";
import { Navigation } from "./nav";

export function SiteShell({ children, page = "home", slug }: {
  children: React.ReactNode;
  slug?: string;
  page?: "home" | "research" | "about" | "deicida" | "legal";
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
        {page !== "legal" && <SiteSchema page={page} slug={slug} />}
        {children}
        {page !== "legal" && <Faq page={page} />}
        {page !== "legal" && <Contact />}
        <div className={styles.footerDetails}>
          <div>
            <h2>Join the waitlist to get earlier access to the model.</h2>
            <Link href="/waitlist">Join waitlist</Link>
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
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </nav>
          <p>Co-designed by Aditya Prasad Panigrahi and Supriya Nayak<br />© 2026 Atom Ctrl. All rights reserved.</p>
        </div>
      </main>
      <div className={styles.reveal}>
        <Footer />
      </div>
    </div>
  );
}
