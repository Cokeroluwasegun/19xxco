"use client";

import Script from "next/script";
import { useEffect } from "react";

import { track } from "@/lib/analytics";
import { useScrollStore } from "@/store/scroll";

/**
 * Plausible, cookie-free. Loads only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set,
 * and reports scroll depth at 25/50/75/100%.
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  useEffect(() => {
    const fired = new Set<number>();
    return useScrollStore.subscribe((state) => {
      for (const depth of [25, 50, 75, 100]) {
        if (state.progress * 100 >= depth && !fired.has(depth)) {
          fired.add(depth);
          track("scroll_depth", { depth });
        }
      }
    });
  }, []);

  if (!domain) return null;

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.tagged-events.js"
      strategy="afterInteractive"
    />
  );
}
