"use client";
import { useEffect, useRef } from "react";
import { INTRO_CALL_URL } from "@/config/pricing";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

type CalendlyApi = {
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement; resize?: boolean }) => void;
};

// Inline Calendly scheduler. Loads Calendly's script once; on client-side
// navigation back to a page with the widget, the script is already there, so
// the widget is initialised directly instead of appending the script again.
export const CalendlyWidget = ({ url = INTRO_CALL_URL }: { url?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = window as unknown as { Calendly?: CalendlyApi };

    if (w.Calendly) {
      if (!el.querySelector("iframe")) {
        w.Calendly.initInlineWidget({ url, parentElement: el, resize: true });
      }
      return;
    }

    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  }, [url]);

  return (
    <div
      ref={ref}
      className="calendly-inline-widget"
      data-url={url}
      data-resize="true"
      style={{ marginTop: "20px", width: "100%", minWidth: 320, minHeight: 700 }}
    />
  );
};
