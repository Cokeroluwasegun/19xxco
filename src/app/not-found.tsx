import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Logo variant="mark" className="h-12 w-auto" />
      <p className="eyebrow mt-8">404</p>
      <h1 className="display-lg mt-4">This page took a different route.</h1>
      <p className="mt-4 max-w-md text-sm text-muted">
        The link is broken or the page moved. The work is still here.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" withArrow>
          Back to home
        </Button>
        <Link
          href="/#contact"
          className="rounded-full border border-white/15 px-5 py-2.5 text-[13px] text-foreground/80 transition-colors hover:border-white/30"
        >
          Talk to us
        </Link>
      </div>
    </main>
  );
}
