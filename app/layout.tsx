import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollOnReload } from "@/components/ScrollOnReload";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const description =
  "Full-stack developer in Tema, Ghana. I build ordering systems, online stores and school platforms with Next.js, TypeScript and PostgreSQL. Open to remote roles worldwide and freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Brian Dela Dogbe | Full-stack developer",
    template: "%s | Brian Dela Dogbe",
  },
  description,
  authors: [{ name: "Brian Dela Dogbe" }],
  openGraph: {
    type: "website",
    siteName: "Brian Dela Dogbe",
    title: "Brian Dela Dogbe | Full-stack developer",
    description,
    url: "/",
  },
  // Proves to Google Search Console that this site belongs to Brian.
  verification: {
    google: "gkwaAf81cFcsC9LJrmAwC7Q91jimhJGZ4bxPXilNUBE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Dela Dogbe | Full-stack developer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#10294a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <ScrollOnReload />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
