import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { IDENTITY, SITE_URL, SOCIALS } from "@/lib/content";
import "./globals.css";

/* Self-hosted per handoff §3 — woff2 in /public/fonts, latin subset only.
   Two faces above the fold are preloaded automatically by next/font;
   the mono family opts out and loads with its first styled node. */

const bricolage = localFont({
  src: "../public/fonts/bricolage-var-latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const switzer = localFont({
  src: [
    { path: "../public/fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/switzer-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/switzer-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../public/fonts/plex-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/plex-mono-500-latin.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/plex-mono-600-latin.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shahjahan — Ecommerce SEO for Shopify & WooCommerce brands",
    template: "%s | Shahjahan",
  },
  description:
    "I grew a UK Shopify store from £1,000 to £10,000 a month in five months. Technical SEO, collections, content and Google Ads for DTC brands in the UK and US.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Shahjahan — Ecommerce SEO",
    title: "Shahjahan — Ecommerce SEO for Shopify & WooCommerce brands",
    description:
      "£1,000 to £10,000 a month in five months for a UK Shopify store. Technical SEO and Google Ads proven in Search Console and your own analytics.",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahjahan — Ecommerce SEO for Shopify & WooCommerce brands",
    description:
      "£1,000 to £10,000/mo in five months for a UK Shopify store. Case studies measured in revenue, not impressions.",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: IDENTITY.name,
    jobTitle: "Ecommerce SEO consultant",
    email: `mailto:${IDENTITY.email}`,
    telephone: IDENTITY.phoneHref.replace("tel:", ""),
    url: SITE_URL,
    knowsAbout: [
      "Technical SEO",
      "E-commerce SEO",
      "Local SEO",
      "Google Ads",
      "Core Web Vitals",
      "Shopify",
      "WooCommerce",
      "Google Analytics 4",
    ],
    sameAs: SOCIALS.map((s) => s.href),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${IDENTITY.name} — Ecommerce SEO`,
    description:
      "Technical ecommerce SEO, collection and content strategy, local SEO, and Google Ads management for Shopify and WooCommerce brands in the UK and US.",
    url: SITE_URL,
    email: IDENTITY.email,
    telephone: IDENTITY.phoneHref.replace("tel:", ""),
    areaServed: ["United Kingdom", "United States"],
    priceRange: "$$",
    serviceType: [
      "Ecommerce technical SEO",
      "Collection and content strategy",
      "Local SEO",
      "Google Ads management",
    ],
  },
];

const jsGate = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${switzer.variable} ${plexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsGate }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
        <RevealObserver />
        {jsonLd.map((obj, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
        ))}
      </body>
    </html>
  );
}
