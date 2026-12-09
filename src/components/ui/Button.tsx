"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { Magnetic } from "@/components/ui/Magnetic";
import { SmoothLink } from "@/components/ui/SmoothLink";
import { track } from "@/lib/analytics";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "ink";
  size?: "md" | "lg";
  className?: string;
  /** Disable the magnetic pull (e.g. in dense layouts). */
  magnetic?: boolean;
  /** Analytics event name, e.g. `cta_click`. */
  event?: string;
  location?: string;
  external?: boolean;
  withArrow?: boolean;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[3px] font-semibold tracking-[-0.01em] transition-[color,background-color,border-color,transform,box-shadow] duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-accent text-[#171307] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-accent-bright hover:shadow-[0_14px_34px_-14px_rgba(217,164,65,0.65),inset_0_1px_0_rgba(255,255,255,0.4)]",
  secondary:
    "border border-foreground/20 text-foreground hover:border-foreground/45 hover:bg-foreground/[0.055]",
  ghost: "text-foreground/75 hover:text-foreground",
  ink: "bg-ink text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-[#24261d] hover:shadow-[0_14px_34px_-16px_rgba(22,23,17,0.7),inset_0_1px_0_rgba(255,255,255,0.12)]",
} as const;

const sizes = {
  md: "px-4 py-2.5 text-[13px]",
  lg: "px-6 py-3.5 text-[14px]",
} as const;

const shineVariants = new Set(["primary", "ink"]);

export function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  className,
  magnetic = true,
  event,
  location,
  external = false,
  withArrow = false,
}: ButtonProps) {
  const handleClick = () => {
    if (event) track(event, { location: location ?? href, href });
  };

  const content = (
    <>
      {shineVariants.has(variant) ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 -translate-x-[220%] skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.38),transparent)] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[320%] motion-reduce:hidden"
        />
      ) : null}
      <span className="relative z-10 flex items-center gap-2.5">
        <span>{children}</span>
        {withArrow ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
    </>
  );

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`;

  const link = external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={handleClick}
      data-cursor="hover"
    >
      {content}
    </a>
  ) : href.startsWith("http") ? (
    <Link href={href} className={classes} onClick={handleClick} data-cursor="hover">
      {content}
    </Link>
  ) : (
    <SmoothLink href={href} className={classes} onClick={handleClick} data-cursor="hover">
      {content}
    </SmoothLink>
  );

  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
