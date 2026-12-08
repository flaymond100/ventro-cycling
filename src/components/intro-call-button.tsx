"use client";

import { useCallback } from "react";
import { ArrowRight } from "lucide-react";
import { INTRO_CALL_URL } from "@/config/pricing";

// "Book a free intro call" button. Opens the Calendly booking popup on click.
// Calendly's script and stylesheet only load when the visitor clicks, so no
// third-party request happens on page load. If the script can't load (ad
// blocker, offline), it falls back to opening Calendly in a new tab.

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";
const CSS_HREF = "https://assets.calendly.com/assets/external/widget.css";

type CalendlyApi = { initPopupWidget: (opts: { url: string }) => void };

function loadCalendly(): Promise<CalendlyApi> {
  const w = window as unknown as { Calendly?: CalendlyApi };
  if (w.Calendly) return Promise.resolve(w.Calendly);

  if (!document.querySelector(`link[href="${CSS_HREF}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = CSS_HREF;
    document.head.appendChild(link);
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    const script = existing ?? document.createElement("script");
    const done = () => (w.Calendly ? resolve(w.Calendly) : reject(new Error("Calendly unavailable")));
    script.addEventListener("load", done);
    script.addEventListener("error", () => reject(new Error("Calendly failed to load")));
    if (!existing) {
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    // Script already loaded earlier (e.g. by the inline widget on another page).
    if (existing && w.Calendly) resolve(w.Calendly);
  });
}

export function IntroCallButton({
  label = "Book a free intro call",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
}) {
  const open = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const calendly = await loadCalendly();
      calendly.initPopupWidget({ url: INTRO_CALL_URL });
    } catch {
      window.open(INTRO_CALL_URL, "_blank", "noopener,noreferrer");
    }
  }, []);

  const style =
    variant === "primary"
      ? { background: "var(--accent)", color: "var(--bg)" }
      : variant === "inverse"
      ? { background: "#F4F4F2", color: "#12110E" }
      : { background: "transparent", color: "var(--fg)", border: "1px solid var(--line)" };

  return (
    <a
      href={INTRO_CALL_URL}
      onClick={open}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-7 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
      style={style}
    >
      {label}
      <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
    </a>
  );
}
