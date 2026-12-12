import { Analytics } from "@vercel/analytics/next";
import { instrumentSerif, monaSans } from "./fonts";
import "./globals.css";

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
