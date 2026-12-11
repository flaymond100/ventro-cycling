import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BOOK_CALL_PATH } from "@/config/pricing";

// "Book a free intro call" button. Links to the /book-a-call page, which
// embeds the Calendly scheduler.

export function IntroCallButton({
  label = "Book a free intro call",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
}) {
  const style =
    variant === "primary"
      ? { background: "var(--accent)", color: "var(--bg)" }
      : variant === "inverse"
      ? { background: "#F4F4F2", color: "#12110E" }
      : { background: "transparent", color: "var(--fg)", border: "1px solid var(--line)" };

  return (
    <Link
      href={BOOK_CALL_PATH}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-7 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
      style={style}
    >
      {label}
      <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
