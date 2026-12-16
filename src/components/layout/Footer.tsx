import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SmoothLink } from "@/components/ui/SmoothLink";
import { site } from "@/lib/brand";
import { nav } from "@/lib/content";

/** The footer links Services to its own page, not the homepage anchor. */
const footerNav = nav.map((item) =>
  item.label === "Services" ? { ...item, href: "/services" } : item,
);

export function Footer() {
  return (
    <footer
      id="footer"
      data-scene-section
      className="relative border-t border-line"
    >
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <SmoothLink
              href="/"
              aria-label={`${site.name} home`}
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <Logo variant="mark" className="h-8 w-auto" />
              <span className="font-display text-sm font-semibold tracking-[0.28em]">
                19XXCO
              </span>
            </SmoothLink>

            <p className="mt-7 max-w-md font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] tracking-[-0.04em]">
              Less busywork.{" "}
              <span className="serif-accent text-accent">More business.</span>
            </p>

            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-muted">
              AI automation, websites and software for businesses that want to
              grow without the admin.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button
                href={site.bookingUrl}
                external={site.bookingExternal}
                variant="secondary"
                size="md"
                event="booking_click"
                location="footer"
                magnetic={false}
                withArrow
              >
                Book a free audit
              </Button>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-[12px] text-foreground/65 transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-9"
          >
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                Navigate
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <SmoothLink
                      href={item.href}
                      className="text-[13px] text-foreground/65 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </SmoothLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                Start
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                <li>
                  <a
                    href={site.bookingUrl}
                    target={site.bookingExternal ? "_blank" : undefined}
                    rel={site.bookingExternal ? "noopener noreferrer" : undefined}
                    className="text-[13px] text-foreground/65 transition-colors hover:text-foreground"
                  >
                    Free audit
                  </a>
                </li>
                <li>
                  <SmoothLink
                    href="/privacy"
                    className="text-[13px] text-foreground/65 transition-colors hover:text-foreground"
                  >
                    Privacy
                  </SmoothLink>
                </li>
                <li>
                  <SmoothLink
                    href="/terms"
                    className="text-[13px] text-foreground/65 transition-colors hover:text-foreground"
                  >
                    Terms
                  </SmoothLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1 w-1 bg-accent" />
            Lagos, Nigeria — built in-house
          </p>
        </div>
      </div>
    </footer>
  );
}
