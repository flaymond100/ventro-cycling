import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Layout } from "@/components";
import { Toaster } from "react-hot-toast";
import Scroll from "@/components/scroll";
import { Consent } from "@/components/consent";

// Outfit (display), DM Sans (body), JetBrains Mono (data and labels).
// Self-hosted (Latin subset, variable weight, OFL licence) so the build never
// fetches from Google Fonts: CI broke when Google served it a font URL
// without a file extension, which crashes next/font/google.
const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-dm-sans",
});

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-outfit",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ventrocycling.com"),
  title: {
    default: "Personal Online Cycling Coach & Training Plans | Ventro",
    template: "%s | Ventro Cycling",
  },
  description:
    "Work 1:1 with an online cycling coach. Power-based plans for cyclists, triathletes and endurance athletes to raise FTP, build endurance and race faster.",
  openGraph: {
    url: "https://www.ventrocycling.com/",
    title: "Personal Online Cycling Coach & Training Plans | Ventro Cycling",
    description:
      "Work 1:1 with an online cycling coach. Power-based plans for cyclists, triathletes and endurance athletes to raise FTP, build endurance and race faster.",
    images: [
      {
        url: "https://firebasestorage.googleapis.com/v0/b/nrc-team.appspot.com/o/files%2Fventro-coaching%2F3.png?alt=media&token=bb7dcbb4-5fb5-4c8a-947d-4f8a7eda6f1e",
        width: 800,
        height: 600,
        alt: "Ventro Cycling Coaching",
      },
    ],
    type: "website",
    locale: "en_US",
    siteName: "Ventro Cycling Coaching",
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Online Cycling Coach & Training Plans | Ventro Cycling",
    description:
      "Work 1:1 with an online cycling coach. Power-based training plans to raise FTP, build endurance and race faster.",
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/`,
  },
};

const LOGO =
  "https://firebasestorage.googleapis.com/v0/b/nrc-team.appspot.com/o/files%2Fventro-coaching%2F3.png?alt=media&token=bb7dcbb4-5fb5-4c8a-947d-4f8a7eda6f1e";

const ORG_ID = "https://www.ventrocycling.com/#organization";
const COACH_ID = "https://www.ventrocycling.com/#coach";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["SportsOrganization", "ProfessionalService"],
      "@id": ORG_ID,
      name: "Ventro Cycling Coaching",
      email: "kostiantyn.garbar@prolog-cycling.com",
      url: "https://www.ventrocycling.com/",
      logo: LOGO,
      image: LOGO,
      founder: { "@id": COACH_ID },
      sport: "Cycling",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Leipzig",
        addressRegion: "Saxony",
        addressCountry: "DE",
      },
      // In person in Leipzig, online everywhere else.
      areaServed: [{ "@type": "City", name: "Leipzig" }, "Worldwide"],
      slogan:
        "Data-Driven Cycling Coaching to Increase FTP, Endurance, and Race Performance.",
      description:
        "Personal cycling coaching and power-based training plans for road cyclists, triathletes, and endurance athletes. Structured, data-driven workouts, training analysis, and regular feedback from an experienced online cycling coach.",
      sameAs: [
        "https://www.instagram.com/ventro.cycling.coaching/",
        "https://www.facebook.com/ventro.cycling.coaching",
      ],
    },
    {
      "@type": "Person",
      "@id": COACH_ID,
      name: "Kostiantyn Garbar",
      alternateName: "Kostiantyn Garbar",
      jobTitle: "Founder & Head Cycling Coach",
      worksFor: { "@id": ORG_ID },
      url: "https://www.ventrocycling.com/about-us/",
      image: "https://www.ventrocycling.com/image/kosta-coach.webp",
      sameAs: ["https://www.instagram.com/ventro.cycling.coaching/"],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Font variables live on <html> so the :root tokens in globals.css
    // (--font-display, --font-body, --font-data) can resolve them.
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${dmSans.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#12110E" />
        {/* Apply the saved theme before first paint (light by default). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("ventro-theme");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")}catch(e){document.documentElement.setAttribute("data-theme","light")}`,
          }}
        />
        <meta
          name="google-site-verification"
          content="XlQzuEWVIkVb3fSpAeOXda1-nx3deFkxsnsuBAm5lec"
        />
        <meta name="robots" content="index,follow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="font-sans">
        <Layout>
          <Scroll />
          <Toaster position="top-right" />
          {children}
        </Layout>
        <Consent />
      </body>
    </html>
  );
}
