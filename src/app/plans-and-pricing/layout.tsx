import "../globals.css";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SHARE_IMAGE } from "@/config/share-image";

export const metadata: Metadata = {
  title: "Coaching Plans & Pricing",
  description:
    "1:1 coaching from an INSCYD-certified coach. Core €175/month, Performance €250/month with an INSCYD PPD test every 6 months, PRO by application.",
  openGraph: {
    title: "Coaching Plans & Pricing | Ventro Cycling",
    description:
      "1:1 coaching from an INSCYD-certified coach. Core €175/month, Performance €250/month with an INSCYD PPD test every 6 months, PRO by application.",
    images: [SHARE_IMAGE],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/plans-and-pricing/`,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.ventrocycling.com/plans-and-pricing/#service",
  name: "Personal Coaching",
  serviceType: "Cycling coaching",
  description:
    "1:1 power-based coaching with personalized training plans, weekly plan updates and performance analysis for road cyclists, triathletes and endurance athletes.",
  provider: { "@id": "https://www.ventrocycling.com/#organization" },
  areaServed: "Worldwide",
  url: "https://www.ventrocycling.com/plans-and-pricing/",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={serviceSchema} />
      {children}
    </>
  );
}
