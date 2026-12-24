"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { IntroCallButton } from "./intro-call-button";

// Full list, also used by the footer.
export const NAV_MENU = [
  { name: "Plans & Pricing", href: "/plans-and-pricing" },
  { name: "INSCYD Test", href: "/inscyd-remote-performance-test" },
  { name: "Free 4-Week Plan", href: "/free-4-week-ftp-builder-plan" },
  { name: "FTP Calculator", href: "/ftp-calculator" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Consulting & Talks", href: "/consulting-and-talks" },
  { name: "Contact", href: "/contact" },
];

// Short labels for the desktop bar, so it never wraps.
const BAR_LINKS = [
  { name: "Plans", href: "/plans-and-pricing" },
  { name: "INSCYD test", href: "/inscyd-remote-performance-test" },
  { name: "Free plan", href: "/free-4-week-ftp-builder-plan" },
  { name: "FTP calculator", href: "/ftp-calculator" },
  { name: "Athletes", href: "/testimonials" },
  { name: "Consulting & talks", href: "/consulting-and-talks" },
  { name: "About", href: "/about-us" },
];

const strip = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const pathname = strip(usePathname() ?? "/");
  const isActive = (href: string) => pathname === strip(href);

  React.useEffect(() => {
    const close = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    // Stays dark in both themes, like the photo heroes under it.
    <nav
      data-theme="dark"
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: "rgba(18,17,14,0.998)",
        backdropFilter: "saturate(140%) blur(20px)",
        WebkitBackdropFilter: "saturate(140%) blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-6 xl:px-0">
        {/* Logo */}
        <Link href="/" aria-label="Ventro home" className="flex shrink-0 items-center">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/white-logo-narrow.webp`}
            alt="Ventro Cycling Coaching"
            width={120}
            height={32}
            priority
            className="h-7 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <ul className="ml-auto hidden items-center gap-1 xl:flex">
          {BAR_LINKS.map(({ name, href }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="relative inline-flex h-9 items-center whitespace-nowrap rounded-md px-3 text-[14px] transition-colors hover:bg-white/[0.06] hover:text-white"
                  style={{ color: active ? "#FFFFFF" : "rgba(255,255,255,0.68)", fontWeight: active ? 500 : 400 }}
                >
                  {name}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 -bottom-[14px] h-[2px]"
                      style={{ background: "#ECD06F" }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-2 xl:ml-4">
          <ThemeToggle />
          <IntroCallButton
            label="Book a free call"
            variant="inverse"
            className="hidden !h-9 !gap-1.5 !rounded-md !px-4 !text-[13px] !font-medium sm:inline-flex"
          />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-white/10 xl:hidden"
            style={{ border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.85)" }}
          >
            {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Menu for screens below 1280 px */}
      {open && (
        <div
          className="h-[calc(100dvh-64px)] overflow-y-auto px-6 pb-10 pt-2 xl:hidden"
          style={{ background: "#12110E", borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <ul className="mx-auto max-w-[1200px]">
            {[...NAV_MENU, { name: "About", href: "/about-us" }].map(({ name, href }) => {
              const active = isActive(href);
              return (
                <li key={href} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-[-0.02em]"
                    style={{ color: active ? "#ECD06F" : "#F4F4F2" }}
                  >
                    {name}
                    <ArrowRight size={18} strokeWidth={1.75} style={{ color: "rgba(255,255,255,0.4)" }} />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto mt-8 max-w-[1200px]">
            <IntroCallButton label="Book a free intro call" className="w-full" />
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
