import type { Metadata } from "next";
import { Footer } from "@/components";
import { JsonLd } from "@/components/json-ld";
import InscydRemotePerformanceTestPage from "@/components/inscyd-remote-performance-test-page";
import {
  INSCYD_CURRENCY,
  INSCYD_FAQ,
  INSCYD_LACTATE_TEST,
  INSCYD_PPD_TEST,
  INSCYD_TESTS,
  formatEuro,
} from "@/config/inscyd";
import { SHARE_IMAGE } from "@/config/share-image";

const PAGE_URL = "https://www.ventrocycling.com/inscyd-remote-performance-test/";
const DESCRIPTION = `INSCYD metabolic testing in Leipzig and remotely. Find out your VO2max, VLamax, FatMax and anaerobic threshold. Remote power test ${formatEuro(INSCYD_PPD_TEST.price)}, lactate test in Leipzig ${formatEuro(INSCYD_LACTATE_TEST.price)}.`;

export const metadata: Metadata = {
  title: "INSCYD Testing: Price & Booking",
  description: DESCRIPTION,
  openGraph: {
    title: "INSCYD Testing: Price & Booking | Ventro Cycling",
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "INSCYD Metabolic Testing",
  serviceType: "Metabolic performance testing",
  description:
    "INSCYD metabolic profiling for cyclists and runners: VO2max, VLamax, FatMax, anaerobic threshold, personal training zones and fuelling guidance.",
  provider: { "@id": "https://www.ventrocycling.com/#organization" },
  areaServed: "Worldwide",
  url: PAGE_URL,
  offers: INSCYD_TESTS.map((test) => ({
    "@type": "Offer",
    name: test.name,
    price: String(test.price),
    priceCurrency: INSCYD_CURRENCY,
    url: `${PAGE_URL}#pricing`,
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: INSCYD_FAQ.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function InscydRemotePerformanceTestRoute() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <InscydRemotePerformanceTestPage />
      <Footer />
    </>
  );
}
