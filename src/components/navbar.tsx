"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { IntroCallButton } from "./intro-call-button";
import { ThemeToggle } from "./theme-toggle";

// ── Tokens ────────────────────────────────────────────────────────────────
const T = {
  ink: "var(--bg)",
  bone: "var(--fg)",
  gold: "var(--accent)",
  dim: "var(--muted)",
  hair: "var(--line)",
};

export const NAV_MENU = [
  { name: "Plans & Pricing", href: "/plans-and-pricing" },
  { name: "INSCYD Test", href: "/inscyd-remote-performance-test" },
  { name: "Free 4-Week Plan", href: "/free-4-week-ftp-builder-plan" },
  { name: "FTP Calculator", href: "/ftp-calculator" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

interface NavItemProps {
  name: string;
  href: string;
  active: boolean;
  onClick?: () => void;
}

function NavItem({ name, href, active, onClick }: NavItemProps) {
  return (
    <li>
      <Link
        href={href}
        onClick={onClick}
        className="font-mono uppercase text-[11px] tracking-[0.08em] transition-colors hover:text-white"
        style={{ color: active ? T.gold : "rgba(255,255,255,0.65)" }}
      >
        {name}
      </Link>
    </li>
  );
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const close = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    // The bar stays dark in both themes, like the photo heroes below it.
    <nav
      data-theme="dark"
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        background: "rgba(18,17,14,0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        {/* Wordmark */}
        <Link href="/" className="flex items-center">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/white-logo-narrow.png`}
            alt="Ventro Cycling Coaching"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_MENU.map(({ name, href }) => (
            <NavItem
              key={href}
              name={name}
              href={href}
              active={pathname === href}
            />
          ))}
        </ul>

        {/* Desktop CTA */}
        {/* Outline, so the page's own gold button stays the one gold action per screen. */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <IntroCallButton label="Book a free call" variant="secondary" className="!h-9 !px-4 !text-[13px]" />
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
        <ThemeToggle />
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-center lg:hidden"
          style={{ color: T.bone }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="border-t px-6 pb-6 pt-4 lg:hidden"
          style={{ background: "rgba(18,17,14,0.97)", borderColor: "rgba(255,255,255,0.06)" }}
        >
          <ul className="flex flex-col gap-5">
            {NAV_MENU.map(({ name, href }) => (
              <NavItem
                key={href}
                name={name}
                href={href}
                active={pathname === href}
                onClick={() => setOpen(false)}
              />
            ))}
          </ul>
          <div className="mt-6">
            <IntroCallButton label="Book a free call" className="w-full" />
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
