import { site } from "@/lib/brand";
import type { PendulumOptions } from "@/lib/pendulum/engine";

/**
 * PENDULUM — everything the hero needs in one place.
 *
 * questions   each one can link somewhere while it is showing (a page, an anchor, a booking form)
 * answer      what the cord turns every question into
 * colors      bg = page, ink = question, paper = answer, tile = the tile, bg2 = colour-wipe background
 * letters     up to three letters on the tile when there is no logo
 * logo        a square PNG/SVG with a see-through background, in public/
 *
 * The tile is ochre with "19" cut into it, so it reads as 19xxco before the
 * header logo is even in view. Swapping the words, colours or type here changes
 * the whole hero.
 */
export const pendulumHero = {
  questions: [
    { text: "Need an AI agent?", link: "#services" },
    { text: "Need a website?", link: "#services" },
    { text: "Need an app?", link: "#services" },
    { text: "Buried in WhatsApp?", link: "#problem" },
    { text: "Need to grow?", link: "#proof" },
  ],
  answer: "We got you.",
  answerLink: site.bookingUrl,

  colors: {
    bg: "#0a0b09",
    ink: "#f0ebdf",
    paper: "#f1c878",
    tile: "#d9a441",
    bg2: "#111310",
  },
  /** Initial cord colour. The engine derives it from the tile after hydration. */
  cord: "#8a6420",

  wipe: false,
  font: "var(--font-display)",
  tracking: "-0.045em",
  uppercase: false,

  letters: "19",
  logo: "",
  speed: 1,
  tileScale: 1,

  tagline: "AI automation · software · web & mobile",
  cta: {
    label: "Book a free automation audit",
    href: site.bookingUrl,
    external: site.bookingExternal,
  },
  srPrefix:
    "19xxco — AI automation, software, websites and apps for growing businesses.",
} satisfies PendulumOptions & {
  cord: string;
  font: string;
  tracking: string;
  tagline: string;
  cta: { label: string; href: string; external: boolean };
  srPrefix: string;
};
