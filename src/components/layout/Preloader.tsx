import { Logo } from "@/components/ui/Logo";

/**
 * Branded curtain, rendered on the server and dismissed by CSS. Because the
 * exit never waits on hydration, the hero is free to paint (and count for
 * LCP) as soon as the stylesheet lands.
 */
export function Preloader() {
  return (
    <div
      className="preloader fixed inset-0 z-[300] flex flex-col justify-between bg-background px-6 py-8 sm:px-10"
      role="status"
      aria-live="polite"
      aria-label="Loading 19xxco"
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow">Nineteenxxco Business Venture</span>
        <span className="eyebrow hidden sm:block">Lagos, Nigeria</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <Logo variant="mark" priority className="h-16 w-auto" />
        <span className="font-display text-sm tracking-[0.5em] text-foreground/80">
          19XXCO
        </span>
        <div className="mt-4 h-px w-40 overflow-hidden bg-white/10">
          <div className="preloader-bar h-full origin-left bg-gradient-to-r from-accent to-glow" />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <span className="eyebrow">Loading the world</span>
        <span className="font-mono text-xs tabular-nums text-foreground/70">
          {"19XX"}
        </span>
      </div>
    </div>
  );
}
