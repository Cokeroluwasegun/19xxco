"use client";

import { PendulumHero } from "@/components/sections/PendulumHero";
import { track } from "@/lib/analytics";
import { pendulumHero } from "@/lib/pendulum/config";

/** The homepage hero: 19xxco's words and colours around the swinging tile. */
export function HomeHero() {
  const { font, tracking, cord, srPrefix, tagline, cta, ...options } =
    pendulumHero;

  return (
    <PendulumHero
      {...options}
      font={font}
      tracking={tracking}
      cord={cord}
      srPrefix={srPrefix}
    >
      <p className="pd-tagline">{tagline}</p>
      <a
        className="pd-cta"
        href={cta.href}
        target={cta.external ? "_blank" : undefined}
        rel={cta.external ? "noopener noreferrer" : undefined}
        onClick={() =>
          track("cta_click", {
            location: "hero-pendulum",
            href: cta.href,
          })
        }
      >
        <span>{cta.label}</span>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M2 8h11M9 4l4 4-4 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </PendulumHero>
  );
}
