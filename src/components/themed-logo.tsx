/* eslint-disable @next/next/no-img-element */
import React from "react";

const LOGOS = {
  prolog: {
    alt: "Prolog Audare Cycling Team",
    light: "/image/logos/prolog-horizontal-espresso.svg",
    dark: "/image/logos/prolog-horizontal-white.svg",
  },
  nrc: {
    alt: "NRC International Team",
    light: "/image/logos/nrc-purple.webp",
    dark: "/image/logos/nrc-white.webp",
  },
  inscyd: {
    alt: "INSCYD",
    light: "/image/logos/inscyd-dark.webp",
    dark: "/image/logos/inscyd-white.webp",
  },
};

/** Partner logo that swaps to its light or dark artwork with the theme. */
export function ThemedLogo({
  name,
  height,
  className = "",
  style,
}: {
  name: keyof typeof LOGOS;
  height: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const l = LOGOS[name];
  const s = { height, width: "auto", ...style };
  return (
    <>
      <img src={l.light} alt={l.alt} loading="lazy" className={`only-light ${className}`} style={s} />
      <img src={l.dark} alt="" aria-hidden loading="lazy" className={`only-dark ${className}`} style={s} />
    </>
  );
}

export default ThemedLogo;
