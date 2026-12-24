import "../globals.css";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { FTP_FAQ } from "@/config/ftp";
import { SHARE_IMAGE } from "@/config/share-image";

const TITLE = "FTP Calculator: W/kg & Power Zones";
const DESCRIPTION =
  "Free cycling FTP calculator. Convert FTP to W/kg, estimate FTP from a 20-minute test and get your power zones and level for men and women.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: `${TITLE} | Ventro Cycling`,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/ftp-calculator/`,
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Cycling FTP Calculator",
  url: "https://www.ventrocycling.com/ftp-calculator/",
  applicationCategory: "SportsApplication",
  operatingSystem: "Any",
  description:
    "Free FTP calculator for cyclists: estimate your Functional Threshold Power, watts per kilogram (W/kg) and training zones from a 20-minute power test, or convert a known FTP to W/kg.",
  provider: { "@id": "https://www.ventrocycling.com/#organization" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FTP_FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema} />
      {children}
    </>
  );
}
