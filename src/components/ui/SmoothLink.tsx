"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent, ReactNode } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

type SmoothLinkProps = ComponentProps<typeof Link> & { children: ReactNode };

/**
 * Next Link that turns same-page hash links into a Lenis scroll instead of a
 * jump. Cross-page links behave normally.
 */
export function SmoothLink({ href, onClick, children, ...rest }: SmoothLinkProps) {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const target = typeof href === "string" ? href : href.pathname ?? "";

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    if (target.startsWith("#")) {
      event.preventDefault();
      scrollTo(target);
      return;
    }

    if (target.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      scrollTo(target.slice(1));
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
