import "../globals.css";
import type { Metadata } from "next";
import { SHARE_IMAGE_TEAM } from "@/config/share-image";

export const metadata: Metadata = {
  title: "Cycling Team Coaching & Consulting",
  description:
    "Cycling team coaching and consulting for clubs and competitive squads. Custom race strategy, group training plans and data-driven feedback from Ventro Cycling Coaching.",
  openGraph: {
    title: "Cycling Team Coaching & Consulting | Ventro Cycling",
    description:
      "Cycling team coaching and consulting for clubs and competitive squads. Custom race strategy, group training plans and data-driven feedback from Ventro Cycling Coaching.",
    images: [SHARE_IMAGE_TEAM],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/team-coaching/`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
