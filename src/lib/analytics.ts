type EventProps = Record<string, string | number | boolean | undefined>;

/**
 * Cookie-free analytics. Plausible is loaded only when a domain is configured
 * (see Analytics.tsx); in development events are logged instead.
 */
export function track(event: string, props?: EventProps) {
  if (typeof window === "undefined") return;

  const plausible = (window as unknown as {
    plausible?: (name: string, options?: { props?: EventProps }) => void;
  }).plausible;

  if (typeof plausible === "function") {
    plausible(event, { props });
  }

  if (process.env.NODE_ENV === "development") {
    console.debug(`[analytics] ${event}`, props ?? {});
  }
}
