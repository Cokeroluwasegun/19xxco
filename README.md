# 19xxco — 3D scroll marketing site

Marketing site for **Nineteenxxco Business Venture** (19xxco), a digital
solutions agency in Lagos, Nigeria. One continuous scroll story: a live
workflow network behind the page that reorganises itself as you move from
problem → services → build showcase → process → proof → clients → contact.

The step-by-step build plan lives in [`AGENTS.md`](./AGENTS.md).

---

## Stack

- Next.js (App Router) + TypeScript, Tailwind CSS v4
- React Three Fiber + drei (hero network, portal rings, process morph, proof burst)
- GSAP + ScrollTrigger (process chapter only, loaded on approach)
- Lenis (smooth scrolling, loaded on idle)
- Zustand (scroll state shared with the 3D scene)
- Zod (form + API validation)

No analytics cookies, no external fonts, no client-side data storage.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run build     # production build
npm run start     # serve the production build
npm run lint      # eslint
```

Node 20+ is recommended.

---

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BOOKING_URL` | yes (placeholder is fine) | Booking form used by every “Book a free automation audit” CTA. Empty falls back to `/#contact` |
| `GOOGLE_SHEETS_WEBHOOK_URL` | for delivery | Apps Script web app URL that appends a row to the leads sheet |
| `GOOGLE_SHEETS_WEBHOOK_SECRET` | no | Shared secret sent with each lead; the script can reject mismatches |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | no | Enables Plausible analytics for that domain. Empty = analytics disabled |
| `NEXT_PUBLIC_TAWK_PROPERTY_ID` | no | Tawk.to property ID. Empty = chat widget disabled |
| `NEXT_PUBLIC_TAWK_WIDGET_ID` | no | Tawk.to widget ID (usually `default`). Defaults to `default` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | no | Google Search Console HTML-tag verification value; renders the meta tag when set |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | no | Bing Webmaster Tools `msvalidate.01` value; renders the meta tag when set |

`.env.example` documents all of them. Never commit `.env.local`.

The leads sheet needs a header row with these columns: `Submitted at`,
`Name`, `Email`, `WhatsApp`, `Business type`, `Message`, `Source`. The Apps
Script receiver appends one row per submission in that order.

---

## Project structure

```text
public/assets/brand     logo lockup, mark, favicons
public/assets/images    imagery (OG image is generated, see below)
src/app                 routes, metadata, sitemap/robots, API route
src/app/globals.css     design tokens, type scale, utilities, motion
src/components/layout   header, footer, preloader, cursor, scroll shell
src/components/sections home chapters + contact form
src/components/three    R3F scene, camera rig, network, rings, morph
src/components/ui       buttons, reveals, counters, logo
src/lib                 copy, brand constants, scene stops, validation
src/store               Zustand scroll store
```

---

## Editing content

- **Copy, services, process, proof, build screens** — `src/lib/content.ts`.
  Every claim on the site lives here. Keep the rule: no invented clients,
  logos or statistics.
- **Proof, case studies and FAQ** — `proof`, `caseStudies` and `faq` in
  `src/lib/content.ts`. There are no testimonials or sales pop-ups anywhere in
  the build: earlier demo entries were removed so nothing on the site claims a
  client or a number that isn't real. The case-study block says the first ones
  are being written, and the FAQ answers are plain claims about how we work.
- **Photography and footage** — `servicesPhotos` and `proof.photo` in
  `src/lib/content.ts`, the service-work scene in `src/app/services/page.tsx`,
  the files in `public/assets/images/`, and the hero loop in
  `public/assets/video/`. `servicesPhotos` are the two data-centre portraits
  (`data-centre-technician.jpg`, `data-centre-admin.jpg`); the lead portrait is
  mirrored in CSS so the technician faces the Services copy. `proof.photo` is
  an illustrative stock photo of a support floor. The Lagos collaboration and
  team-meeting stills are real, unwatermarked photographs from Pexels (free
  licence, attribution not required).
  The hero loop is an 8-second 960×508 H.264 cut of Pexels clip 9464653
  (Mikhail Nilov) with a matching poster; the activity card over it is
  **sample data**, not a real customer.
- **Names, links, booking URL, copyright year** — `src/lib/brand.ts`.
- **Camera path and scene state per chapter** — `src/lib/scene.ts`. Each stop
  maps a section to camera position/target/FOV plus network, rings, morph and
  burst values. Anchors come from `[data-scene-section]` elements, so new
  sections need that attribute to join the path.
- **Design tokens** — `src/app/globals.css` (`@theme`). Tailwind v4 has no
  `tailwind.config.js`; tokens are CSS variables.

---

## Design system (short)

| Token | Value | Use |
|---|---|---|
| `--color-background` | `#0a0a08` | page base (warm near-black) |
| `--color-surface` | `#131210` | cards, panels |
| `--color-raised` | `#1b1915` | nested surfaces |
| `--color-foreground` | `#f4efe4` | primary text (bone) |
| `--color-muted` | `#a7a094` | body copy |
| `--color-faint` | `#8c8578` | labels, meta (AA on background) |
| `--color-accent` | `#e8a33d` | primary actions, labels |
| `--color-accent-bright` | `#f6c877` | hover, hot cores |
| `--color-glow` | `#c2603a` | secondary glow, burnt sienna |
| `--color-sage` | `#8d9a76` | low-key third tone in gradients |

The palette is deliberately warm and low-saturation: bone type on warm ink,
one ochre accent, a burnt-sienna glow used sparingly, and a whisper of sage in
the background gradients. No neon violet, no rainbow gradients.

- **Type**: Space Grotesk (display) + Geist (body), loaded with `next/font`.
  Fluid scale: `display-xl`, `display-lg`, `h2`, `h3`, `body`, `small`.
- **Layout**: 12-column grid, `container-page` max 1280px, generous section
  padding.
- **Motion**: one easing language in `src/lib/motion.ts`; durations
  `fast 0.3`, `base 0.6`, `slow 1.2`. Entrances are CSS; GSAP is reserved for
  the horizontal process timeline.
- **Texture**: film grain overlay, sparing glass (`bg-white/[0.03]` +
  `backdrop-blur`). Keep both subtle.

---

## How the scroll/3D system works

1. `SmoothScrollProvider` measures one anchor per `[data-scene-section]`,
   then publishes `{ progress, index, t, activeSection }` to the Zustand
   store on a rAF-throttled native scroll listener.
2. `SceneController` reads the store with `getState()` inside `useFrame`,
   blends the two nearest camera stops with smoothstep and damps the rig.
3. `SceneCanvas` mounts the canvas only on `/`, after first paint, and only
   when WebGL is available, the device is not low-end and reduced motion is
   off. Otherwise `StaticWorld` (pure gradients) is the complete experience.
4. The canvas pauses when the tab is hidden and caps DPR at 1.25 (mobile) /
   1.75 (desktop), with an FPS watchdog that drops to 1 when frames get
   expensive.

**Fallbacks**: no WebGL → static gradient field; low-end/touch → no canvas;
`prefers-reduced-motion` → no canvas, no pinning, no horizontal scroll,
fade-only entrances. All content is real DOM and readable without JS.

---

## Contact form → Google Sheets

`POST /api/lead` validates with the same Zod schema as the client, applies a
honeypot (`company` field) and an in-memory rate limit (5 requests / 10 min /
IP), then forwards one row to the Google Sheets webhook:

```json
{
  "secret": "",
  "name": "Ada Obi",
  "email": "ada@example.com",
  "whatsapp": "+234…",
  "businessType": "Retail",
  "message": "…",
  "source": "19xxco.com",
  "submittedAt": "2026-01-01T00:00:00.000Z"
}
```

`GOOGLE_SHEETS_WEBHOOK_URL` points at a Google Apps Script web app deployed
with “Anyone” access. Paste this into the sheet's Apps Script editor
(Extensions → Apps Script), then Deploy → New deployment → Web app:

```js
const HEADERS = ["Submitted at", "Name", "Email", "WhatsApp", "Business type", "Message", "Source"];
const SECRET = ""; // must match GOOGLE_SHEETS_WEBHOOK_SECRET when set

function doPost(e) {
  const data = JSON.parse((e.postData && e.postData.contents) || "{}");
  if (SECRET && data.secret !== SECRET) return asJson({ ok: false });
  SpreadsheetApp.getActiveSpreadsheet()
    .getSheets()[0]
    .appendRow([
      data.submittedAt,
      data.name,
      data.email,
      data.whatsapp,
      data.businessType,
      data.message,
      data.source,
    ]);
  return asJson({ ok: true });
}

function asJson(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

The route times out after 8 seconds. Responses: `200 {ok:true,
delivered:true}`, `422 {fields}` for validation, `429` rate limited, `502`
webhook failure. With no webhook configured the route returns `200 {ok:true,
delivered:false}` and logs a warning, so the UI stays reviewable locally.
The in-memory limiter is per instance; for stricter limits use Vercel KV or
Upstash.

The CTA links and the form are intentionally separate: `NEXT_PUBLIC_BOOKING_URL`
should point at a scheduler (Cal.com, Airtable share form, …), while the
on-page form writes to the sheet through the API route.

---

## Analytics

Plausible is loaded only when `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set. Events:
`cta_click` (with `location`), `booking_click`, `form_submit`,
`scroll_depth` (25/50/75/100). See `src/lib/analytics.ts` and
`src/components/layout/Analytics.tsx`.

---

## Live chat (Tawk.to)

The chat bubble is the Tawk.to widget, mounted by
`src/components/layout/TawkChat.tsx`. It is disabled unless both
`NEXT_PUBLIC_TAWK_PROPERTY_ID` and `NEXT_PUBLIC_TAWK_WIDGET_ID` are set, so
local work and preview deploys stay quiet.

1. Create a property at <https://dashboard.tawk.to>. Copy the two IDs out of
   the embed URL: `https://embed.tawk.to/<PROPERTY_ID>/<WIDGET_ID>`.
2. Put them in `.env.local` (and in Vercel) and restart `next dev`.
3. The widget sits above the sticky “Book a free audit” button. If you move
   it, adjust `api.customStyle.visibility` in `TawkChat.tsx` or the position
   in the Tawk dashboard (Dashboard → Administration → Chat Widget →
   Appearance).

Notes:

- **No phone number is exposed.** Visitors chat in the widget; replies come
  from the Tawk inbox on desktop/mobile, with push notifications.
- The script is injected on idle after first paint (`requestIdleCallback`,
  3.5 s worst-case timeout, 2.5 s fallback), so it never competes with the
  hero for bandwidth or the main thread.
- Offline hours, welcome message, AI Assist and canned replies are configured
  in the Tawk dashboard, not in this repo.

---

## Accessibility & SEO

- Semantic landmarks, one `h1` per page, ordered headings, skip link.
- Keyboard navigation, focus trap in the mobile menu, visible focus rings.
- AA contrast (the faint token was lifted to `#857c9f` for this).
- Reduced motion: fade-only version with no 3D and no pinned sections.
- Metadata API: title/description, canonical, Open Graph + Twitter.
  Per-page metadata goes through `pageMetadata()` in `src/lib/seo.ts`, which
  also sets each page's own `og:url`/`og:title`/`og:description`.
  `src/app/opengraph-image.tsx` generates the 1200×630 card at build time
  (no binary to commit).
- Structured data (`src/lib/schema.ts`, rendered with `<JsonLd>`):
  `WebSite`, `Organization` + `ProfessionalService` (with `OfferCatalog`),
  one `Service` per offering, `FAQPage` on the home page, `BreadcrumbList`
  and `ContactPage` on the subpages. Visible breadcrumbs match the markup.
- `sitemap.xml` (with `lastModified` from `src/lib/seo.ts`), `robots.txt`,
  `manifest.webmanifest` and `public/llms.txt` (plain-text summary for AI
  crawlers and answer engines).
- One canonical host: `https://19xxco.com`. The apex↔www redirect lives in
  Vercel (Project → Settings → Domains: make `19xxco.com` primary so
  `www.19xxco.com` redirects to it). Do **not** add a host redirect in
  `next.config.ts` — it loops with Vercel's domain redirect.
- `lang="en-NG"`, one `h1` per page, internal links to `/services` from the
  home services section and the footer.
- Search Console / Bing ownership checks: set
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and/or
  `NEXT_PUBLIC_BING_SITE_VERIFICATION` (see `.env.example`), or use the HTML
  file method — the Google verification file lives at
  `public/googlec1fe5b20ee9f19a1.html` and is served from the site root.
  Do not delete it; Search Console re-checks it periodically.

---

## Performance notes

The heavy work is deliberately off the critical path:

- Hero is a server component; its entrance is pure CSS, so LCP does not wait
  for hydration.
- The preloader is server-rendered and dismissed by a CSS animation.
- Lenis loads on idle; GSAP/ScrollTrigger only when the process chapter is
  within ~900px of the viewport; Zod only when the form is focused.
- Three.js is a separate dynamic chunk, mounted after first paint and never
  on low-end / reduced-motion.
- The WebGL scene uses one points draw call and one line draw call for the
  network, instancing where it matters, and disposes on unmount.

Lighthouse on this project was measured on a heavily loaded 2-core macOS
host with software WebGL (SwiftShader), where even a near-static page
(`/privacy`) scores ~67 performance. On that host the home page lands around
40–55 with Accessibility/SEO/Best Practices at 100. Treat those absolute
numbers as a floor, not a forecast — re-run on an idle machine or against
the deployed URL:

```bash
npx lighthouse https://19xxco.com \
  --only-categories=performance,accessibility,seo,best-practices \
  --form-factor=mobile --screenEmulation.mobile \
  --throttling-method=simulate
```

Targets to verify: LCP < 2.5 s, CLS < 0.05 (currently 0), TBT < 200 ms,
Accessibility/SEO ≥ 90.

---

## Deploy (Vercel)

1. Push the repository to GitHub/GitLab.
2. **New Project → import** the repo. Framework preset: Next.js. No custom
   build command needed.
3. Add the environment variables for Production (and Preview if useful):
   `NEXT_PUBLIC_BOOKING_URL`, `GOOGLE_SHEETS_WEBHOOK_URL`,
   `GOOGLE_SHEETS_WEBHOOK_SECRET`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`,
   `NEXT_PUBLIC_TAWK_PROPERTY_ID`, `NEXT_PUBLIC_TAWK_WIDGET_ID`,
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
4. Deploy, then **Settings → Domains → add `19xxco.com`** (and `www`),
   pointing DNS at Vercel as instructed.
5. Confirm HTTPS, then enable **Analytics → Web Analytics** only if you are
   not using Plausible.
6. Image optimisation is on by default. Security headers are defined in
   `next.config.ts`.
7. Submit the production form and confirm a row appears in the Google Sheet
   leads tab.

---

## Before launch — replace these placeholders

| Placeholder | Where |
|---|---|
| Airtable share-form URL (booking) | `NEXT_PUBLIC_BOOKING_URL` |
| Google Sheets webhook URL | `GOOGLE_SHEETS_WEBHOOK_URL` |
| Plausible domain | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` |
| Tawk.to property + widget ID | `NEXT_PUBLIC_TAWK_PROPERTY_ID`, `NEXT_PUBLIC_TAWK_WIDGET_ID` |
| Privacy policy text | `src/app/privacy/page.tsx` |
| Terms text | `src/app/terms/page.tsx` |
| **Hero footage + activity card** | `public/assets/video/` and `src/components/sections/HeroMotion.tsx` — footage is an illustrative Pexels clip; the activity card is sample data |

The Open Graph image is generated from `src/app/opengraph-image.tsx`; edit
that file to change it.

---

## QA checklist

- [ ] Real Android (Chrome) and iPhone (Safari): scroll, menu, form
- [ ] Slow 4G throttling: hero readable, no layout shift
- [ ] `prefers-reduced-motion`: no canvas, no pinning, content intact
- [ ] WebGL disabled: static gradient world, everything readable
- [ ] Keyboard only: skip link, header, menu focus trap, form errors
- [ ] Form → Google Sheet end to end, including honeypot and rate limit
- [ ] No testimonials, borrowed logos or invented statistics anywhere
- [ ] Seed/demo screens labelled (hero activity card, NageOS sample dashboard)
- [ ] All placeholders above replaced
