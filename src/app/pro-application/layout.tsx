import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PRO Coaching Application",
  description:
    "Apply for Ventro PRO: 1:1 cycling coaching for the full season, built on your INSCYD metabolic profile. Limited to 4 athletes, by application.",
  openGraph: {
    title: "PRO Coaching Application | Ventro Cycling",
    description:
      "Apply for Ventro PRO: 1:1 cycling coaching for the full season, built on your INSCYD metabolic profile. Limited to 4 athletes, by application.",
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/pro-application/`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
