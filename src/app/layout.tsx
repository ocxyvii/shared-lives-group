import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import { site, heroEyebrow } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Shared Lives Group | Youth-led community organisation in rural Kenya",
    template: "%s | Shared Lives Group",
  },
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Shared Lives Group | Youth-led community organisation in rural Kenya",
    description: site.description,
    url: site.url,
    locale: "en_KE",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Shared Lives Group — youth-led community organisation in rural Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shared Lives Group | Youth-led community organisation in rural Kenya",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf9f6",
  colorScheme: "light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  url: site.url,
  areaServed: "Rural Kenya",
  knowsAbout: [
    "Health access",
    "Rights education",
    "Economic empowerment",
    "Advocacy",
    "Legal support",
    "Psychosocial support",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <SkipLink />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
