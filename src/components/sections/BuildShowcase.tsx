"use client";

import { useEffect, useRef, useState } from "react";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMedia";
import { buildShowcase } from "@/lib/content";

const steps = buildShowcase.steps;

type Step = (typeof steps)[number];

export function BuildShowcase() {
  const wrap = useRef<HTMLDivElement>(null);
  const compact = useMediaQuery("(max-width: 1023px)");
  const reduced = usePrefersReducedMotion();
  const staticMode = compact || reduced;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (staticMode) return;
    const node = wrap.current;
    if (!node) return;

    let raf = 0;
    let queued = false;

    const update = () => {
      const rect = node.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const raw = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      // Quantise so React only re-renders when something visible changes.
      const next = Math.round(raw * 72) / 72;
      setProgress((current) => (current === next ? current : next));
    };

    const schedule = () => {
      if (queued) return;
      queued = true;
      raf = requestAnimationFrame(() => {
        queued = false;
        update();
      });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [staticMode]);

  if (staticMode) return <StaticShowcase />;

  const step = Math.min(2, Math.floor(progress * 3));
  const chatCount = Math.min(
    buildShowcase.chat.length,
    2 + Math.floor(progress * 3 * 5),
  );

  return (
    <section
      id="build"
      data-scene-section
      aria-labelledby="build-title"
      className="paper-section relative"
    >
      <div ref={wrap} className="relative lg:h-[300vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
          <div className="container-page py-24 lg:py-0">
            <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="lg:col-span-5">
                <SectionLabel tone="light">{buildShowcase.label}</SectionLabel>
                <h2 id="build-title" className="h2 mt-6 max-w-[15ch]">
                  {buildShowcase.title}
                </h2>
                <p className="mt-4 max-w-md font-display text-xl leading-snug tracking-[-0.02em] text-foreground/90">
                  {buildShowcase.sub}
                </p>
                <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-faint">
                  {buildShowcase.note}
                </p>

                <div className="relative mt-9 hidden min-h-[340px] lg:block">
                  {steps.map((item, index) => (
                    <StepCopy
                      key={item.name}
                      step={item}
                      active={index === step}
                    />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-col items-center">
                  <Phone step={step} chatCount={chatCount} progress={progress} />
                  <StepRail step={step} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StaticShowcase() {
  return (
    <section
      id="build"
      data-scene-section
      aria-labelledby="build-title"
      className="paper-section section-pad relative"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <SectionLabel tone="light">{buildShowcase.label}</SectionLabel>
          <h2 id="build-title" className="h2 mt-6">
            {buildShowcase.title}
          </h2>
          <p className="body-lg mt-4 text-muted">{buildShowcase.sub}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {steps.map((item, index) => (
            <article
              key={item.name}
              className="flex flex-col border border-line bg-white/35 p-5"
            >
              <p className="font-mono text-[10px] tracking-[0.08em] text-sienna">
                {item.index} — {item.name}
              </p>
              <h3 className="mt-3 font-display text-xl leading-tight tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                {item.body}
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-[12px] text-foreground/65"
                  >
                    <span className="mt-[7px] h-px w-3 shrink-0 bg-sienna/60" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <div
                aria-hidden="true"
                className="ink-scope mt-5 h-[470px] overflow-hidden border border-ink/15 bg-[#0a0907]"
              >
                <Screen step={index} chatCount={buildShowcase.chat.length} />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-md text-[11px] leading-relaxed text-faint">
          {buildShowcase.note}
        </p>
      </div>
    </section>
  );
}

function StepCopy({ step, active }: { step: Step; active: boolean }) {
  return (
    <div
      aria-hidden={!active}
      className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        active
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <p className="font-mono text-[10px] tracking-[0.08em] text-sienna">
        {step.index} — {step.name}
      </p>
      <h3 className="mt-3 max-w-[24ch] font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.02em]">
        {step.title}
      </h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        {step.body}
      </p>
      <ul className="mt-5 flex flex-col gap-2">
        {step.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-center gap-2.5 text-[12.5px] text-foreground/65"
          >
            <span className="h-px w-3 bg-sienna/60" />
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepRail({ step }: { step: number }) {
  return (
    <div className="mt-7 flex items-center gap-5 sm:gap-7" aria-hidden="true">
      {steps.map((item, index) => (
        <div key={item.name} className="flex items-center gap-2.5">
          <span
            className={`h-px transition-all duration-500 ${
              index === step ? "w-9 bg-sienna" : "w-4 bg-ink/25"
            }`}
          />
          <span
            className={`font-mono text-[9px] uppercase tracking-[0.18em] transition-colors duration-500 ${
              index === step ? "text-ink" : "text-faint"
            }`}
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function Phone({
  step,
  chatCount,
  progress,
}: {
  step: number;
  chatCount: number;
  progress: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="ink-scope relative w-full max-w-[310px]"
      style={{
        transform: `perspective(1400px) rotateY(${7 - progress * 7}deg) rotateX(${4 - progress * 4}deg) translate3d(0, ${14 - progress * 26}px, 0)`,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      <div className="relative rounded-[2.6rem] border border-ink/20 bg-[#0e0c09] p-2.5 shadow-[0_36px_90px_-50px_rgba(22,23,17,0.9)]">
        <div className="relative h-[470px] overflow-hidden rounded-[2.05rem] bg-[#0a0907]">
          <div key={step} className="page-enter h-full">
            <Screen step={step} chatCount={chatCount} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Screen({ step, chatCount }: { step: number; chatCount: number }) {
  if (step === 0) return <ChatScreen chatCount={chatCount} />;
  if (step === 1) return <PageScreen />;
  return <DashboardScreen />;
}

function ChatScreen({ chatCount }: { chatCount: number }) {
  const messages = buildShowcase.chat.slice(0, chatCount);

  return (
    <div className="flex h-full flex-col bg-[#0a0907]">
      <div className="flex items-center gap-2.5 border-b border-white/[0.06] px-4 py-3.5">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-glow text-[9px] font-semibold tracking-wide text-[#140e06]">
          MN
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium">
            {buildShowcase.page.brand}
          </p>
          <p className="flex items-center gap-1.5 text-[10px] text-emerald-400/90">
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            online
          </p>
        </div>
        <span className="ml-auto rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#f2d9ab]">
          AI
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3.5 pb-4 pt-3">
        {messages.map((message, index) => (
          <div
            key={`${message.from}-${index}`}
            className={`chat-in max-w-[86%] rounded-2xl px-3 py-2 text-[11.5px] leading-snug ${
              message.from === "system"
                ? "ml-auto rounded-br-md bg-accent/20 text-foreground/90"
                : "mr-auto rounded-bl-md bg-white/[0.06] text-foreground/80"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.06] p-2.5">
        <div className="flex items-center justify-between rounded-full bg-white/[0.04] px-3.5 py-2 text-[10.5px] text-faint">
          Message
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[9px] text-background">
            ↑
          </span>
        </div>
      </div>
    </div>
  );
}

function PageScreen() {
  const page = buildShowcase.page;

  return (
    <div className="flex h-full flex-col bg-[#0b0907]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <span className="font-display text-[12px] tracking-tight">
          {page.brand}
        </span>
        <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
          Cart · 2
        </span>
      </div>

      <div className="flex-1 px-4 py-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(130%_100%_at_20%_0%,rgba(232,163,61,0.22),rgba(10,9,7,0)_62%)] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full border border-accent/20 bg-accent/5"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-6 h-24 w-24 rounded-full border border-glow/20 bg-glow/5"
          />
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-accent">
            {page.eyebrow}
          </span>
          <p className="mt-3 font-display text-2xl leading-none tracking-[-0.03em]">
            {page.title}
          </p>
          <p className="mt-2 font-display text-lg text-accent">{page.price}</p>
          <p className="mt-2.5 max-w-[30ch] text-[10.5px] leading-relaxed text-muted">
            {page.body}
          </p>
        </div>

        <div className="mt-3.5 w-full rounded-full bg-accent py-2.5 text-center text-[11px] font-medium text-[#140e06]">
          {page.cta}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {page.trust.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-foreground/55"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {["Choose tray", "Pay securely", "We deliver"].map((label, index) => (
            <div
              key={label}
              className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-2"
            >
              <span className="font-mono text-[8px] text-accent">
                0{index + 1}
              </span>
              <p className="mt-1 text-[9px] leading-tight text-foreground/60">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="pb-3 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
        {page.note}
      </p>
    </div>
  );
}

function DashboardScreen() {
  const bars = [34, 58, 42, 74, 52, 84, 66, 92];

  return (
    <div className="flex h-full flex-col bg-[#0a0907]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3.5">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
          Today
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-400">
          <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-400" />
          synced
        </span>
      </div>

      <div className="flex-1 px-3.5 py-3">
        <div className="flex flex-col gap-2">
          {buildShowcase.dashboard.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5"
            >
              <p className="text-[9px] uppercase tracking-[0.12em] text-faint">
                {stat.label}
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-lg tracking-tight">
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] text-emerald-400">
                  {stat.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.12em] text-faint">
              Orders this week
            </span>
            <span className="font-mono text-[9px] text-accent">+18%</span>
          </div>
          <div className="mt-3 flex items-end gap-1" aria-hidden="true">
            {bars.map((height, index) => (
              <span
                key={index}
                className="w-full rounded-sm bg-gradient-to-t from-accent/25 to-accent"
                style={{ height: height * 0.42 }}
              />
            ))}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              Latest order {buildShowcase.order.id}
            </p>
            <p className="mt-1 text-[10.5px] text-foreground/80">
              {buildShowcase.order.label}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10.5px]">{buildShowcase.order.value}</p>
            <span className="mt-1 inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-300">
              {buildShowcase.order.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
