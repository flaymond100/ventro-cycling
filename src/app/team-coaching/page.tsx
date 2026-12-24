import type { Metadata } from "next";
import Link from "next/link";

// Old address of /consulting-and-talks/. GitHub Pages has no server redirects,
// so this page forwards visitors and search engines with a meta refresh.
const TARGET = "/consulting-and-talks/";

export const metadata: Metadata = {
  title: "Consulting & Talks",
  alternates: { canonical: `https://www.ventrocycling.com${TARGET}` },
};

export default function TeamCoachingRedirect() {
  return (
    <main className="px-6 py-40 text-center">
      <meta httpEquiv="refresh" content={`0; url=${TARGET}`} />
      <p>
        This page has moved to{" "}
        <Link href={TARGET} className="underline underline-offset-4">
          Consulting &amp; Talks
        </Link>
        .
      </p>
    </main>
  );
}
