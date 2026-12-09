"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SmoothLink } from "@/components/ui/SmoothLink";
import { site } from "@/lib/brand";
import { nav } from "@/lib/content";

export function SiteHeader() {
  const pathname = usePathname();
  const { lock, unlock } = useSmoothScroll();
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Paper-rooted routes need an inverted header until the dark overlay opens.
  const paperRoute =
    pathname === "/contact" ||
    pathname === "/privacy" ||
    pathname === "/terms";
  const onPaper = paperRoute && !open;

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let hidden = false;

    const onScroll = () => {
      const y = window.scrollY;
      const shouldHide = y > lastY && y > 180;
      lastY = y;

      if (header.current) {
        header.current.dataset.scrolled = y > 24 ? "true" : "false";
      }
      if (shouldHide !== hidden && !open) {
        hidden = shouldHide;
        if (header.current) {
          header.current.style.transform = hidden
            ? "translateY(-110%)"
            : "translateY(0)";
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Close on navigation and never arrive with the header still hidden.
  useEffect(() => {
    setOpen(false);
    if (header.current) {
      header.current.style.transform = "translateY(0)";
      header.current.dataset.scrolled = "false";
    }
  }, [pathname]);

  // Focus trap + scroll lock while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    lock();
    const node = panel.current;
    const focusable = node?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlock();
    };
  }, [open, lock, unlock]);

  return (
    <>
      <header
        ref={header}
        data-scrolled="false"
        className={`fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] data-[scrolled=true]:backdrop-blur-xl ${
          onPaper
            ? "text-ink data-[scrolled=true]:border-b data-[scrolled=true]:border-ink/10 data-[scrolled=true]:bg-paper/88"
            : "data-[scrolled=true]:border-b data-[scrolled=true]:border-line data-[scrolled=true]:bg-background/85"
        }`}
      >
        <div className="container-page flex h-[76px] items-center justify-between">
          <SmoothLink
            href="/"
            aria-label={`${site.name} home`}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <Logo
              variant="mark"
              tone={onPaper ? "light" : "dark"}
              className="h-7 w-auto"
              priority
            />
            <span className="font-display text-[13px] font-semibold tracking-[0.28em]">
              19XXCO
            </span>
          </SmoothLink>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <SmoothLink
                key={item.href}
                href={item.href}
                className={`link-underline font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                  onPaper
                    ? "text-ink/65 hover:text-ink"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {item.label}
              </SmoothLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                href={site.bookingUrl}
                external={site.bookingExternal}
                size="md"
                event="booking_click"
                location="header"
                withArrow
              >
                Book a free audit
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden ${
                onPaper
                  ? "border-ink/20 hover:border-ink/45"
                  : "border-line hover:border-white/30"
              }`}
            >
              <span
                className={`h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={panel}
          className="menu-enter fixed inset-0 z-[65] flex flex-col justify-between bg-background px-6 pb-10 pt-28 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {nav.map((item, index) => (
              <div
                key={item.href}
                className="menu-item"
                style={{ animationDelay: `${0.06 * index + 0.08}s` }}
              >
                <SmoothLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-line py-4 font-display text-4xl tracking-[-0.04em] text-foreground"
                >
                  <span className="font-mono text-[10px] text-faint">
                    0{index + 1}
                  </span>
                  {item.label}
                </SmoothLink>
              </div>
            ))}
          </nav>

          <div className="flex flex-col gap-6">
            <Button
              href={site.bookingUrl}
              external={site.bookingExternal}
              size="lg"
              event="booking_click"
              location="mobile-menu"
              className="w-full"
              magnetic={false}
            >
              Book a free automation audit
            </Button>
            <div className="flex items-center justify-between">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-xs text-foreground/60"
              >
                LinkedIn
              </a>
              <span className="eyebrow">Lagos, Nigeria</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
