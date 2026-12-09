"use client";

import { useRef, useState, type FormEvent } from "react";

import { businessTypes } from "@/lib/content";
import { track } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

/** Zod only ships when the form is actually used. */
const loadValidation = () => import("@/lib/validation");

const inputClass =
  "w-full rounded-[2px] border border-white/12 bg-white/[0.035] px-3.5 py-3 text-sm text-foreground placeholder:text-faint/80 transition-colors duration-300 hover:border-white/25 focus:border-accent/70 focus:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";

const labelClass =
  "mb-2 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const payload = {
      name: String(raw.name ?? ""),
      email: String(raw.email ?? ""),
      whatsapp: String(raw.whatsapp ?? ""),
      businessType: String(raw.businessType ?? ""),
      message: String(raw.message ?? ""),
    };

    const { fieldErrors, leadSchema } = await loadValidation();
    const parsed = leadSchema.safeParse({
      ...payload,
      whatsapp: payload.whatsapp || undefined,
    });

    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          company: String(raw.company ?? ""),
        }),
      });

      if (!response.ok) throw new Error("Request failed");

      track("form_submit", { businessType: parsed.data.businessType });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending that. Please try again, or book a call directly.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[420px] flex-col items-start justify-center rounded-[3px] border border-white/12 bg-[#0e0f0c] p-8 sm:p-10"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-6 font-display text-3xl tracking-tight">That&apos;s in.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          We&apos;ll read it properly and reply within about 4 hours. If it&apos;s
          urgent, book the audit directly and pick a time.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-[13px] text-foreground/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-foreground"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onFocusCapture={() => {
        void loadValidation();
      }}
      noValidate
      className="rounded-[3px] border border-white/12 bg-[#0e0f0c] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
          Tell us what to automate
        </p>
        <span className="font-mono text-[10px] text-faint">~2 min</span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
            placeholder="Ada Obi"
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-[11px] text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-[11px] text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="whatsapp" className={labelClass}>
            WhatsApp <span className="text-faint/70">(optional)</span>
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            placeholder="+234 800 000 0000"
          />
        </div>

        <div>
          <label htmlFor="businessType" className={labelClass}>
            Business type
          </label>
          <select
            id="businessType"
            name="businessType"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.businessType)}
            aria-describedby={errors.businessType ? "business-error" : undefined}
            className={`${inputClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%239d93b8' stroke-width='1.5'%3E%3Cpath d='M2 4l4 4 4-4'/%3E%3C/svg%3E")] bg-[right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled className="bg-surface">
              Select one
            </option>
            {businessTypes.map((type) => (
              <option key={type} value={type} className="bg-surface">
                {type}
              </option>
            ))}
          </select>
          {errors.businessType ? (
            <p id="business-error" className="mt-1.5 text-[11px] text-red-400">
              {errors.businessType}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className={labelClass}>
          What do you want to automate?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass} resize-none`}
          placeholder="Orders in DMs, slow replies, manual follow-ups — whatever eats the day."
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-[11px] text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot — hidden from humans, irresistible to bots. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          data-cursor="hover"
          className="group inline-flex items-center justify-center gap-2.5 rounded-[2px] bg-accent px-6 py-3.5 text-sm font-semibold text-[#171307] transition-colors duration-300 hover:bg-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e0f0c] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-[#140e06]/30 border-t-[#140e06]" />
              Sending
            </>
          ) : (
            <>
              Request the audit
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>

        {status === "error" ? (
          <p role="alert" className="text-[12px] leading-relaxed text-red-400">
            {errorMessage}
          </p>
        ) : (
          <p className="text-[11px] leading-relaxed text-faint">
            We&apos;ll only use this to reply. No lists, no spam.
          </p>
        )}
      </div>
    </form>
  );
}
