import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Lenis already smooths scrolling — keep GSAP's lag smoothing out of the way.
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger };
