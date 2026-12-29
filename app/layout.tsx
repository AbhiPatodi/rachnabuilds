import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./components/studio/studio.css";
import { studioFonts } from "./components/studio/fonts";
import { AnalyticsScripts } from "./components/AnalyticsScripts";
import { TawkChat } from "./components/TawkChat";
import { ExitIntentPopup } from "./components/ExitIntentPopup";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { StudioMotion } from "./components/studio/StudioMotion";
import { ThemeProvider } from "./components/ThemeProvider";
import { FoundVia } from "./components/FoundVia";

// viewport-fit=cover lets env(safe-area-inset-*) resolve in the installed PWA,
// so the admin bottom bar can sit above the iPhone home indicator.
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FBF8F1" };

export const metadata: Metadata = {
  metadataBase: new URL('https://rachnabuilds.com'),
  // Lets Google show a large picture (Discover, results). A page that sets
  // its own robots (reports, proposals, admin, portal, training, audit)
  // replaces this whole object, so its noindex still wins.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  title: "Rachna Builds — Shopify Conversion Optimization & Store Development",
  description:
    "Rachna Jain, Shopify conversion specialist and store developer. We fix underperforming stores and build new ones made to convert. 50+ stores, 4+ years.",
  keywords: [
    'Shopify conversion optimization', 'Shopify CRO specialist', 'Shopify conversion rate',
    'Shopify developer', 'Shopify expert', 'Shopify store build',
    'WooCommerce to Shopify migration', 'Shopify speed optimisation',
    'e-commerce developer India', 'Rachna Jain', 'Rachna Builds',
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "RB Admin",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
  openGraph: {
    title: "Rachna Builds — Shopify Conversion Optimization & Store Development",
    description:
      "Rachna Jain, Shopify conversion specialist and store developer. We fix underperforming stores and build new ones made to convert. 50+ stores, 4+ years.",
    // No url here on purpose: each page sets its own (lib/seo.ts pageMeta),
    // so a page can never share the home address by accident.
    siteName: "Rachna Builds",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rachna Builds — Shopify & E-Commerce Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@rachnabuilds",
    description:
      "Rachna Jain, Shopify conversion specialist and store developer. We fix underperforming stores and build new ones made to convert. 50+ stores, 4+ years.",
  },
};

const GOOGLE_FONTS = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&family=Lexend:wght@400;700;900&family=DM+Sans:wght@400;500;600;700&family=Caveat:wght@400;700&display=swap';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash: set theme before paint */}
        <script dangerouslySetInnerHTML={{ __html: `try{const m=localStorage.getItem('rb_theme');const a=location.pathname.indexOf('/admin')===0;document.documentElement.setAttribute('data-theme',a&&m==='dark'?'dark':'light');}catch(e){}` }} />
        {/* Older pages (blog, tools, portal, admin) use seven Google font
            families. The home page uses only its own two (next/font, hosted
            with the site), so it skips this stylesheet and does not wait for
            Google. Written by a plain script so every other page gets the
            stylesheet exactly as before (render-blocking, in <head>). */}
        <script dangerouslySetInnerHTML={{ __html: `if(location.pathname!=='/'){document.write('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${GOOGLE_FONTS}">')}` }} />
        <noscript><link rel="stylesheet" href={GOOGLE_FONTS} /></noscript>
        <meta name="theme-color" content="#06D6A0" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        {/* JSON-LD: Person + ProfessionalService schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://rachnabuilds.com/#person",
                "name": "Rachna Jain",
                "url": "https://rachnabuilds.com",
                "image": "https://rachnabuilds.com/og-image.png",
                "jobTitle": "Shopify Conversion Optimization Specialist & E-Commerce Developer",
                "description": "Shopify conversion optimization specialist and store developer with 4+ years experience and 50+ stores launched.",
                "sameAs": [
                  "https://www.linkedin.com/in/rachna-jain-a2150110b",
                  "https://www.instagram.com/rachnabuilds",
                  "https://www.upwork.com/freelancers/~01806f752cdfa1ed0e"
                ]
              },
              {
                "@type": "ProfessionalService",
                "@id": "https://rachnabuilds.com/#service",
                "name": "Rachna Builds",
                "url": "https://rachnabuilds.com",
                "image": "https://rachnabuilds.com/og-image.png",
                "logo": "https://rachnabuilds.com/branding/rachna-builds-logo-512.png",
                "description": "Shopify store development, CRO, speed optimisation, and e-commerce consulting for global brands.",
                "founder": { "@id": "https://rachnabuilds.com/#person" },
                "sameAs": ["https://www.instagram.com/rachnabuilds"],
                "areaServed": ["IN", "GB", "US", "AU", "FR"],
                "serviceType": [
                  "Shopify Conversion Optimization",
                  "Shopify Development",
                  "Shopify Plus Development",
                  "Platform Migration to Shopify",
                  "Shopify Speed Optimisation"
                ],
                "offers": {
                  "@type": "Offer",
                  "name": "Free Shopify Store Audit",
                  "price": "0",
                  "priceCurrency": "USD",
                  "url": "https://rachnabuilds.com/free-audit"
                }
              }
            ]
          })}}
        />
      </head>
      <body className={studioFonts} suppressHydrationWarning>
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_META_PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}
        <ThemeProvider>
          {children}
          <AnalyticsScripts />
          <TawkChat />
          <ExitIntentPopup />
          <WhatsAppFloat />
          <StudioMotion />
          <FoundVia />
        </ThemeProvider>
      </body>
    </html>
  );
}
