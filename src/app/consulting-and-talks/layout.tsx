import "../globals.css";
import type { Metadata } from "next";
import { SHARE_IMAGE_TEAM } from "@/config/share-image";

const DESCRIPTION =
  "Consulting for cycling teams and clubs, plus talks and workshops on training, fuelling and racing. With Kostiantyn Garbar, sports director in Leipzig, in person or online.";

export const metadata: Metadata = {
  title: "Cycling Consulting, Talks & Workshops",
  description: DESCRIPTION,
  openGraph: {
    title: "Cycling Consulting, Talks & Workshops | Ventro Cycling",
    description: DESCRIPTION,
    images: [SHARE_IMAGE_TEAM],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/consulting-and-talks/`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
