import "../globals.css";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SHARE_IMAGE } from "@/config/share-image";

export const metadata: Metadata = {
  title: "Free 4-Week FTP Builder Plan",
  description:
    "Download a free 4-week FTP builder training plan. Structured, power-based cycling workouts to raise your Functional Threshold Power and build endurance.",
  openGraph: {
    title: "Free 4-Week FTP Builder Plan | Ventro Cycling",
    description:
      "Download a free 4-week FTP builder training plan. Structured, power-based cycling workouts to raise your Functional Threshold Power and build endurance.",
    images: [SHARE_IMAGE],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/free-4-week-ftp-builder-plan/`,
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Free 4-Week FTP Builder Plan",
  description:
    "A free 4-week structured, power-based cycling training plan to raise your Functional Threshold Power (FTP) and build endurance.",
  url: "https://www.ventrocycling.com/free-4-week-ftp-builder-plan/",
  // Required by Google for Product data (Merchant listings).
  image: SHARE_IMAGE.url,
  // Google accepts only a Brand here, not a link to our organization data.
  brand: { "@type": "Brand", name: "Ventro Cycling Coaching" },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: "https://www.ventrocycling.com/free-4-week-ftp-builder-plan/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={productSchema} />
      {children}
    </>
  );
}
