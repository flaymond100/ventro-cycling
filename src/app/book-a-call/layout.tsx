import "../globals.css";
import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/config/share-image";

export const metadata: Metadata = {
  title: "Book a Free Intro Call",
  description:
    "Book a free 30-minute intro call with Ventro Cycling Coaching. Talk through your goals, training history and which coaching option fits you.",
  openGraph: {
    title: "Book a Free Intro Call | Ventro Cycling",
    description:
      "Book a free 30-minute intro call with Ventro Cycling Coaching. Talk through your goals, training history and which coaching option fits you.",
    images: [SHARE_IMAGE],
  },
  alternates: {
    canonical: `https://www.ventrocycling.com/book-a-call/`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
