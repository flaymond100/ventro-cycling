import "../globals.css";
import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/config/share-image";

export const metadata: Metadata = {
  title: "Cyclist Reviews & Coaching Results",
  description:
    "Reviews from coached cyclists and triathletes: FTP gains, race podiums and season goals reached with 1:1 power-based coaching at Ventro Cycling.",
  openGraph: {
    title: "Cyclist Reviews & Coaching Results | Ventro Cycling",
    description:
      "Reviews from coached cyclists and triathletes: FTP gains, race podiums and season goals reached with 1:1 power-based coaching at Ventro Cycling.",
    images: [SHARE_IMAGE],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/testimonials/`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
