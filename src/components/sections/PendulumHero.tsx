"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import type {
  Pendulum,
  PendulumOptions,
  PendulumQuestion,
} from "@/lib/pendulum/engine";
import "@/lib/pendulum/pendulum.css";

type Props = PendulumOptions & {
  /** A CSS font-family for the headline, e.g. "var(--font-display)". */
  font?: string;
  /** The headline's letter-spacing, e.g. "-0.035em". */
  tracking?: string;
  /** Prefix for the search-engine heading, e.g. "19xxco — ...". */
  srPrefix?: string;
  /** Initial cord colour, before the engine derives it from the tile. */
  cord?: string;
  className?: string;
  /** Whatever sits at the bottom of the hero: the tile always hangs clear of it. */
  children?: ReactNode;
};

const text = (q: PendulumQuestion) =>
  typeof q === "string" ? q : q.text;

/**
 * The swinging hero. Drop it anywhere: it fills its width and is a full screen
 * tall by default. Every prop can change while it runs.
 */
export function PendulumHero({
  font,
  tracking,
  srPrefix,
  cord,
  className,
  children,
  ...options
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const engine = useRef<Pendulum | null>(null);

  // The words are rendered once (for search engines and the first paint);
  // after that the engine owns them.
  const [first] = useState(options);
  const latest = useRef(options);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let cancelled = false;
    let instance: Pendulum | null = null;

    // Three comes in its own chunk, after first paint: the words are already
    // readable and the hero never blocks the initial render on WebGL.
    import("@/lib/pendulum/engine")
      .then(({ createPendulum }) => {
        if (cancelled || !node.isConnected) return;
        instance = createPendulum(node, latest.current);
        engine.current = instance;
      })
      .catch(() => {
        node.classList.add("pd-still");
      });

    return () => {
      cancelled = true;
      instance?.destroy();
      engine.current = null;
    };
  }, []);

  // Pass every change straight to the running engine.
  const key = JSON.stringify(options);
  useEffect(() => {
    latest.current = options;
    engine.current?.update(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const colors = options.colors ?? {};
  const vars = {
    ...(font ? { "--pd-font": font } : {}),
    ...(tracking ? { "--pd-track": tracking } : {}),
    ...(cord ? { "--pd-cord": cord } : {}),
    ...(colors.bg ? { "--pd-bg": colors.bg } : {}),
    ...(colors.ink ? { "--pd-ink": colors.ink } : {}),
    ...(colors.paper ? { "--pd-paper": colors.paper } : {}),
    ...(colors.tile ? { "--pd-tile": colors.tile } : {}),
    ...(colors.bg2 ? { "--pd-bg2": colors.bg2 } : {}),
  } as CSSProperties;

  const firstQuestion = text(first.questions?.[0] ?? "Need a hand?");
  const allQuestions = (first.questions ?? [])
    .map((question) => text(question))
    .join(" ");

  return (
    <section
      ref={ref}
      id="hero"
      data-scene-section
      aria-labelledby="hero-title"
      className={`pd${first.uppercase !== false ? " pd-upper" : ""}${
        first.wipe ? " pd-wipe-on" : ""
      }${className ? ` ${className}` : ""}`}
      style={vars}
    >
      <div className="pd-wipe" aria-hidden="true" />
      <div className="pd-glow" aria-hidden="true" />

      {/* The real heading for search engines and screen readers: every question and the answer. */}
      <h1 id="hero-title" className="pd-sr" data-sr>
        {`${srPrefix ? `${srPrefix} ` : ""}${allQuestions} ${
          first.answer ?? ""
        }`}
      </h1>

      <div className="pd-lines" aria-hidden="true">
        <p className="pd-line pd-q">
          <span data-q>{firstQuestion}</span>
        </p>
        <p className="pd-line pd-a">
          <span data-a>{first.answer ?? "We got you."}</span>
        </p>
      </div>

      <a
        className="pd-hit"
        href={first.answerLink || "#"}
        aria-label={first.answer ?? "Book a free automation audit"}
      />

      <div className="pd-shadow" aria-hidden="true" />
      <svg className="pd-cord" aria-hidden="true">
        <line />
        <circle r="3.4" />
      </svg>
      <canvas className="pd-gl" aria-hidden="true" />
      <span className="pd-grab" aria-hidden="true" />

      {children ? <div className="pd-foot">{children}</div> : null}
    </section>
  );
}
