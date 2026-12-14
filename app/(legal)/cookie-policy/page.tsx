import { CookieSettings } from "@/components/site/cookies";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/cookie-policy",
  title: "Cookie Policy · Atom Ctrl",
  description: "How Atom Ctrl uses browser storage for the waitlist, measures visits and handles your cookie choices.",
  image: "/assets/cards/plan.png",
});

export default function CookiePolicy() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <time dateTime="2026-12-15">Updated 15 December 2026</time>
      <p>This policy explains what Atom Ctrl stores in your browser on atomctrl.com, how we measure visits and what you can control. Read it alongside our <Link href="/privacy-policy">Privacy Policy</Link>.</p>

      <h2>1. Cookies and similar technologies</h2>
      <p>Cookies are small pieces of data your browser can send back to a website with later requests. Session storage keeps information in a browser tab. The browser cache saves copies of files so it can reuse them.</p>
      <p>Our site code does not set advertising cookies or use advertising pixels. The waitlist uses session storage to carry your email between pages.</p>

      <h2>2. Browser storage inventory</h2>
      <dl>
        <dt>Analytics preference · Atom Ctrl</dt>
        <dd>The <code>atom-analytics</code> cookie remembers whether you allowed or declined analytics for 180 days on this browser. It contains only your choice.</dd>
        <dt>Waitlist prefill · Atom Ctrl</dt>
        <dd><code>waitlist-prefill</code> is a session storage entry containing the email you submit on the homepage. It saves you from entering the address twice. The waitlist page removes the entry after filling the form. If you leave before that happens, closing the tab normally clears it.</dd>
        <dt>Site files · Atom Ctrl via Vercel</dt>
        <dd>Your browser may cache images, fonts and video segments to speed up loading and playback. How long a file stays depends on its cache settings and your browser. You can clear cached files at any time.</dd>
      </dl>

      <h2>3. Analytics</h2>
      <p>If you opt in, Vercel Web Analytics counts visits using a temporary identifier derived from incoming requests. It works without third-party tracking cookies. Reports help us understand traffic by page, referring site, approximate location and device.</p>
      <p>Vercel discards the visitor session after 24 hours. Aggregate reports can remain available longer. See <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s analytics privacy documentation</a> for details.</p>

      <h2>4. Third-party websites</h2>
      <p>“Get in touch” opens Typeform on a separate site. Typeform and the social sites we link to may set their own cookies. Their notices and controls apply there.</p>

      <h2>5. Managing your choices</h2>
      <p>Open <CookieSettings /> to change your choice at any time. Declining stops future analytics on this browser.</p>
      <p>To skip email prefill, open the <Link href="/waitlist">waitlist page</Link> directly. If storage is blocked, you can still enter your email there.</p>
      <p>Use your browser’s privacy settings to block cookies, clear site data or remove cached files. Clearing browser data leaves a confirmed signup in our database. You can <Link href="/privacy-policy#requests">request removal separately</Link>.</p>

      <h2>6. Updates and contact</h2>
      <p>We’ll revise this page and the date above when our use of these technologies changes. For questions, email <a href="mailto:aditya@atomctrl.com">aditya@atomctrl.com</a>.</p>
    </>
  );
}
