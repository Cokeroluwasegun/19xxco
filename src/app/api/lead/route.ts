import { NextResponse } from "next/server";

import { fieldErrors, leadSchema } from "@/lib/validation";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, { count: number; reset: number }>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

/**
 * One row per lead in the "Leads" sheet. The Apps Script receiver maps these
 * keys onto columns, so keep them stable — see the README for the sheet layout.
 */
function toRow(lead: {
  name: string;
  email: string;
  whatsapp?: string;
  businessType: string;
  message: string;
}) {
  return {
    secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET ?? "",
    name: lead.name,
    email: lead.email,
    whatsapp: lead.whatsapp ?? "",
    businessType: lead.businessType,
    message: lead.message,
    source: "19xxco.com",
    submittedAt: new Date().toISOString(),
  };
}

async function appendToSheet(row: ReturnType<typeof toRow>) {
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhook) return false;

  const response = await fetch(webhook, {
    method: "POST",
    // Apps Script answers with a 302 to googleusercontent.com; following it
    // with a plain fetch keeps the result readable.
    redirect: "follow",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Sheets webhook responded ${response.status}${detail ? `: ${detail.slice(0, 200)}` : ""}`,
    );
  }

  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = (body ?? {}) as Record<string, unknown>;

  // Honeypot: a real person never fills this. Accept silently.
  if (typeof payload.company === "string" && payload.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fields: fieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  const configured = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL);

  // Placeholder mode: the form still succeeds locally so the flow is reviewable.
  if (!configured) {
    console.warn(
      "[lead] GOOGLE_SHEETS_WEBHOOK_URL is not set — lead accepted but not stored.",
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    await appendToSheet(toRow(parsed.data));
    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[lead] Google Sheets write failed", error);
    return NextResponse.json(
      { error: "We couldn't save that. Please try again or book a call." },
      { status: 502 },
    );
  }
}
