import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy · Atom Ctrl",
  description: "What Atom Ctrl collects when you browse, contact us or join the waitlist, and how to request deletion.",
  image: "/assets/cards/understand.png",
});

export default function PrivacyPolicy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <time dateTime="2026-12-15">Updated 15 December 2026</time>
      <p>This notice explains how Atom Ctrl handles personal information on atomctrl.com, including our research pages, early access waitlist and contact channels. You can browse without creating an account.</p>

      <h2>1. Who handles your information</h2>
      <p>Atom Ctrl operates this website. For privacy requests or complaints, contact Aditya Prasad Panigrahi at <a href="mailto:aditya@atomctrl.com">aditya@atomctrl.com</a>.</p>

      <h2>2. Information we collect and why</h2>
      <dl>
        <dt>Website requests</dt>
        <dd>When you visit, your browser sends technical information such as your IP address, requested URL and browser details to Vercel, our hosting provider. This helps serve pages, diagnose errors and protect the site.</dd>
        <dt>Website usage</dt>
        <dd>With your permission, we use Vercel Web Analytics to understand which pages people read and where visits come from. Reports can include page paths, referring sites, approximate location, device type and browser. See our <Link href="/cookie-policy">Cookie Policy</Link> for details.</dd>
        <dt>Waitlist signups</dt>
        <dd>If you start on the homepage, your browser temporarily holds your email to fill in the next form. When you select “Join waitlist” on the <Link href="/waitlist">signup page</Link>, you ask us to email you about early access to WAM-0.1. We store your email and the time you joined in Neon Postgres. We use the address to manage access requests and prevent duplicate signups.</dd>
        <dt>Messages and enquiries</dt>
        <dd>If you email us or submit our Typeform contact form, we receive the contact details and message you provide. We use them to respond and follow up on your request.</dd>
      </dl>

      <h2>3. Service providers and transfers</h2>
      <p>Vercel processes website traffic and runs the signup form on our behalf. Neon hosts our waitlist database. Typeform processes responses when you use the external contact form. These providers may process information outside your country.</p>
      <p>Our research and social links also lead to other websites. Their privacy policies apply when you visit them.</p>

      <h2>4. Retention and security</h2>
      <p>Waitlist records have no automatic expiry. You can request removal at any time. The signup form sends your email to our server without adding it to the page URL. Database credentials stay on the server, and the public form cannot list subscribers.</p>
      <p>Hosting logs, analytics reports and correspondence follow separate retention settings. The browser storage periods in our Cookie Policy apply only to the items listed there.</p>

      <h2 id="requests">5. Your choices and rights</h2>
      <p>You can ask to access, correct or delete your information. To withdraw your request for early access emails, <a href="mailto:aditya@atomctrl.com?subject=Remove%20me%20from%20the%20waitlist">email us to leave the waitlist</a> from the address you used. You can still browse the site after leaving.</p>
      <p>We may ask for information to verify your request. If you have a complaint, describe what happened and the outcome you’re seeking. Depending on where you live, you may also have the right to complain to a data protection authority.</p>

      <h2>6. Changes to this notice</h2>
      <p>We’ll update this page and the date above when our data practices change.</p>
    </>
  );
}
