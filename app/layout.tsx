import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { instrumentSerif, monaSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  publisher: SITE_NAME,
  icons: { icon: "/assets/atom-mark-favicon.png", apple: "/assets/atom-mark-favicon.png" },
  robots: { "max-image-preview": "large" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} ${instrumentSerif.variable} ${monaSans.className} h-full bg-white antialiased`}
    >
      <body className="min-h-full bg-white text-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
