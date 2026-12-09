import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { problem } from "@/lib/content";

export function Problem() {
  return (
    <section
      id="problem"
      data-scene-section
      aria-labelledby="problem-title"
      className="paper-section section-pad relative overflow-clip"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel tone="light">{problem.label}</SectionLabel>
            <Reveal depth={6}>
              <h2 id="problem-title" className="h2 mt-6 max-w-[16ch]">
                Your business runs on WhatsApp.{" "}
                <span className="text-ink-muted">Your systems don&apos;t.</span>
              </h2>
            </Reveal>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <Reveal depth={6} delay={0.1}>
              <p className="body-lg max-w-md text-muted">{problem.body}</p>
              <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-faint">
                Four places the day leaks. All of them fixable.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid border-t border-line sm:grid-cols-2 sm:border-t-0">
          {problem.points.map((point, index) => (
            <li
              key={point.title}
              className="border-b border-line py-7 sm:border-t sm:py-9 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <Reveal depth={7} delay={index * 0.06}>
                <div className="flex items-start gap-4">
                  <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-sienna">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl leading-tight tracking-[-0.025em] sm:text-[1.4rem]">
                      {point.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
                      {point.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal depth={7} delay={0.1}>
          <div className="mt-16 border-y border-line">
            <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sienna">
                {problem.flowLabel}
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                Message to payment
              </p>
            </div>

            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {problem.flow.map((item, index) => (
                <li
                  key={item.step}
                  className={`relative flex flex-col gap-3 border-b border-line py-6 last:border-b-0 sm:border-r sm:pb-7 sm:last:border-r-0 lg:border-b-0 ${
                    index === 0 ? "sm:pr-6 lg:pl-0" : "sm:px-6 lg:pl-6"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-sienna">
                      {item.step}
                    </span>
                    {index < problem.flow.length - 1 ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className="hidden h-3.5 w-3.5 text-ink/30 lg:block"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      >
                        <path
                          d="M3 10h13M11 5l5 5-5 5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                  </div>
                  <div>
                    <p className="font-display text-[1.05rem] leading-tight tracking-[-0.02em] text-ink">
                      {item.title}
                    </p>
                    <p className="mt-1.5 max-w-[26ch] text-[12px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal depth={6} delay={0.12}>
          <p className="mt-8 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            {problem.line}
          </p>
        </Reveal>

        <Reveal depth={8} delay={0.14}>
          <p className="mt-16 max-w-4xl font-display text-[clamp(2.1rem,4.8vw,4rem)] leading-[1.02] tracking-[-0.045em] sm:mt-24">
            {problem.turnLead}{" "}
            <span className="serif-accent text-sienna">{problem.turnAccent}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
