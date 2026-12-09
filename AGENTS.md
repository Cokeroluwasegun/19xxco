# 19xxco 3D Scroll Website: Step-by-Step Build Guide

Use this file as the single source of truth for this project. Work **one step at a time**. Do not move on until the step's checklist passes.

---

## 0. Project Context

```text
PROJECT: Marketing website for 19xxco (Nineteenxxco Business Venture),
a digital solutions agency in Lagos, Nigeria.

SERVICES: AI automation and integration (AI agents, workflow automation,
WhatsApp automation, APIs), custom software, web and mobile apps,
marketing (brand, performance, SEO).

FLAGSHIP BUILD: NageOS, an AI-powered WhatsApp operations system for
African SMEs (orders, payments, customer conversations). In development.
Stack: FastAPI, Next.js, PostgreSQL.

PROOF POINTS: MVPs in 5-10 days, ~4 hour average response time, full-stack
team, async-first.

HARD RULES:
- NEVER invent clients, testimonials, logos, or statistics.
  Use a "first case studies coming soon" block.
- Primary CTA: "Book a free automation audit" (Cal.com placeholder URL).
- Audience: Nigerian/African SME owners and founders; secondary: intl startups.
- Tone: confident, clear, modern. No buzzword soup.

STACK: Next.js (App Router) + TypeScript + Tailwind CSS, React Three Fiber,
@react-three/drei, GSAP + ScrollTrigger, Lenis, Framer Motion.
Ask before adding any other dependency.

PERFORMANCE: Lighthouse 90+ mobile. Lazy-load 3D after first paint. Cap
DPR at 1.5-2. Lighter scene on mobile/low-end. Respect prefers-reduced-motion.

WORKFLOW: Make small, reviewable changes. Explain what you changed and
list files touched. Do not refactor unrelated code.
```

---

## Step 1: Scaffold the project

**Prompt**

```text
Create a Next.js (App Router) + TypeScript + Tailwind project in the
current folder. Install: three, @react-three/fiber, @react-three/drei,
gsap, lenis, framer-motion, zustand. Install types for three.
Set up this folder structure:

src/app (layout.tsx, page.tsx, globals.css)
src/components/ui
src/components/sections
src/components/three
src/lib (utils, constants)
src/store (scroll store)
public/models, public/fonts

Add a README with run instructions. Do not build any UI yet.
```

**Done when**
- `npm run dev` runs with no errors
- Folder structure exists
- Blank page loads

---

## Step 2: Design system

**Prompt**

```text
Create a design system in Tailwind config and globals.css:

COLORS (CSS variables + Tailwind tokens):
- bg: #0a0016 (near-black violet)
- surface: slightly lighter violet-black
- text: off-white; muted: 60% opacity off-white
- accent: one electric color (choose a vivid violet-blue or cyan)
- accent-soft: a secondary glow color

TYPE: one display font (e.g. Space Grotesk, Sora or Clash-style) and one
clean sans for body via next/font. Define a fluid type scale with clamp():
display-xl, display-lg, h2, h3, body, small.

SPACING + GRID: 12-column grid, generous section padding, max width 1280px.

MOTION TOKENS: export from src/lib/motion.ts:
- easeOut, easeInOut (cubic-bezier values)
- durations: fast 0.3, base 0.6, slow 1.2

Add a film grain overlay utility and a glass card utility (sparing use).
Build a temporary /design page showing colors, type and buttons.
```

**Done when**
- `/design` page shows tokens clearly
- Fonts load without layout shift

---

## Step 3: Smooth scroll + GSAP wiring

**Prompt**

```text
Set up Lenis smooth scrolling and connect it to GSAP ScrollTrigger:
- A client component SmoothScrollProvider in layout.tsx
- Lenis drives ScrollTrigger via lenis.on('scroll', ScrollTrigger.update)
  and gsap.ticker
- Register ScrollTrigger once; clean up on unmount
- Disable Lenis smoothing when prefers-reduced-motion is set

Create a zustand store (src/store/scroll.ts) exposing:
- progress (0-1 over the whole page)
- activeSection (string)
Update it from a ScrollTrigger on the page wrapper.
```

**Done when**
- Scrolling feels smooth, no jitter
- Store values update in React DevTools or console

---

## Step 4: Persistent 3D canvas and scene engine

**Prompt**

```text
Create a fixed, full-screen React Three Fiber <Canvas> behind the page
content (pointer-events: none, except where noted). Requirements:
- Lazy-load with next/dynamic (ssr: false) AFTER first paint
- dpr capped at [1, 1.5]; antialias off on mobile
- A SceneController component reads scroll store progress and moves the
  camera along a CatmullRomCurve3 path (camera rig), smoothing with damp
- Export a config array of scene "stops" (progress ranges) so each
  section can register camera position, target and scene state
- A useIsLowEnd hook (touch device, small screen, low hardwareConcurrency,
  or Save-Data) and a usePrefersReducedMotion hook
- Pause rendering (frameloop 'never') when the tab is hidden
- Fallback: when low-end or reduced motion, render a static gradient
  background instead of the canvas

Add a simple placeholder mesh so I can verify the camera moves on scroll.
```

**Done when**
- Camera moves along a path as you scroll
- Canvas not mounted on reduced-motion
- Tab hidden pauses rendering

---

## Step 5: Hero scene (workflow network)

**Prompt**

```text
Build the hero 3D object: a "workflow network" of ~60-120 glowing nodes
connected by thin lines, procedural (no external models). Requirements:
- Nodes as instanced meshes for performance; lines as LineSegments
- Slow idle rotation and gentle float
- Mouse parallax moves the camera slightly (disabled on touch)
- Accent-colored glow; subtle bloom ONLY if FPS stays above 55 on desktop
- Node count reduced by half on mobile

Build the Hero section (HTML over the canvas):
- Headline: "We automate the busywork. You scale the business."
- Subline: one sentence about AI automation, software and apps built
  in days, not months
- Primary CTA: "Book a free automation audit"; secondary: "See how it works"
- Headline words reveal with a GSAP split-text style stagger

Keep the hero content readable if WebGL fails.
```

**Done when**
- Hero looks cinematic and loads fast
- Mobile shows the lighter version

---

## Step 6: Preloader, custom cursor, navigation

**Prompt**

```text
Add:
1. Preloader: branded progress animation that finishes when fonts and the
   hero scene are ready (max 2.5 seconds, never block content on failure)
2. Custom cursor (desktop only): small dot + soft follower, grows on
   links/buttons. Hide on touch.
3. Magnetic button component: buttons subtly pull toward the cursor
4. Navbar: logo, links (Services, Process, Work, Contact), CTA button.
   Hides on scroll down, shows on scroll up. Mobile menu with full-screen
   overlay and focus trap.
5. Sticky "Book a free audit" button that appears after the hero.

Everything keyboard accessible with visible focus states.
```

**Done when**
- Keyboard-only navigation works
- Nothing breaks on touch devices

---

## Step 7: Problem section (chaos to order)

**Prompt**

```text
Build the Problem section. As the user scrolls, the camera moves INTO the
network; nodes scatter into chaos (random drift, flicker) and then snap
back into an ordered layout (grid or ring).
Copy (short): lost orders, slow replies on WhatsApp, manual follow-ups,
scattered spreadsheets. End with a line that sets up the solution.
Use ScrollTrigger scrub tied to the scene state, not separate timers.
```

**Done when**
- Scrubbing up and down reverses the animation cleanly

---

## Step 8: Services section (four portals)

**Prompt**

```text
Build the Services section with four items: AI Automation & Integration,
Software Development, Web & Mobile Apps, Marketing.
Each is a 3D-feeling card or floating panel (CSS 3D tilt on hover, or
R3F planes) with a short capability list:
- AI Automation: custom AI agents, workflow automation, API integrations,
  RAG and assistants
- Software: SaaS platforms, internal tools, APIs and backends, data pipelines
- Web & Mobile: marketing sites, web apps, iOS and Android, design engineering
- Marketing: brand identity, performance ads, SEO and content, social and
  lifecycle
Stagger-reveal on scroll. Tilt disabled on touch and reduced motion.
```

**Done when**
- Cards animate in smoothly, text stays crisp

---

## Step 9: NageOS showcase

**Prompt**

```text
Build the NageOS showcase, a scroll-pinned section:
- A 3D phone (simple procedural rounded box with a screen plane, or a
  free CC0 model under 1.5 MB, Draco-compressed)
- On the screen, a WhatsApp-style chat built as an HTML texture or DOM
  overlay aligned to the screen
- As the user scrolls, messages appear in sequence: customer asks about a
  product, NageOS replies, an order is captured, a payment is confirmed
- A dashboard panel assembles beside the phone (orders, payments, status)
- Label it clearly as "In development"; use illustrative sample data and
  say so. No real client claims.
- Short copy on what NageOS does for African SMEs
```

**Done when**
- Section pins, plays in order, and unpins cleanly
- Works on mobile with a simplified layout

---

## Step 10: Process timeline

**Prompt**

```text
Build the Process section as a pinned horizontal scroll timeline with
five steps: Discovery, Strategy, Design, Build, Grow.
Use these one-liners:
1. Discovery: we map the business, users and systems
2. Strategy: a written plan with a measurable outcome
3. Design: interfaces and brand systems that are fast and memorable
4. Build: engineered in-house and shipped iteratively
5. Grow: we measure, tune and stay on as a partner
The 3D scene morphs between five simple shapes, one per step
(e.g. point, line, plane, cube, sphere cluster). On mobile, switch to a
vertical stacked layout with no pinning.
```

**Done when**
- Horizontal scroll feels natural, no scroll-jacking on mobile

---

## Step 11: Speed and proof section

**Prompt**

```text
Build the Proof section:
- Animated counters: "5-10 days" MVP turnaround, "~4 hr" average response
- Short subtext for each, plus "Full-stack, one team" and "Async by default"
- A subtle particle burst when counters finish
- A "First case studies coming soon" block with a CTA to be the first
  client. Do NOT add fake logos, quotes or numbers.
```

**Done when**
- No invented claims anywhere in the section

---

## Step 12: Final CTA and contact form

**Prompt**

```text
Build the Final CTA section. The camera pulls back to reveal the whole
network lit up. Include:
- Headline, short copy, "Book a free automation audit" button (Cal.com URL
  from env var NEXT_PUBLIC_BOOKING_URL)
- A contact form: name, email, WhatsApp number (optional), business type
  (select), what do you want to automate (textarea)
- Client + server validation (zod). POST to an API route /api/lead which
  forwards JSON to N8N_WEBHOOK_URL (env var) with a timeout and error handling
- Honeypot field and basic rate limiting
- Success and error states, no page reload
- Do not store data in the repo
Create .env.example with all variables.
```

**Done when**
- Form submits to a test webhook successfully
- Errors display clearly

---

## Step 13: Footer and extra pages

**Prompt**

```text
Build a minimal footer: logo, short description, links (Services, Process,
Work, Contact), LinkedIn
(https://www.linkedin.com/company/nine-teenxxco-business-venture),
and copyright "Nineteenxxco Business Venture". Add simple /privacy and
/terms placeholder pages. Add smooth page transitions between routes using
Framer Motion without breaking scroll position.
```

---

## Step 14: Performance and fallbacks

**Prompt**

```text
Audit and optimize:
- Lazy-load canvas and heavy sections; code-split three/drei imports
- Use instancing; dispose geometries/materials on unmount
- Adaptive DPR (drei PerformanceMonitor) that lowers quality if FPS drops
- Compress any models with Draco/meshopt; textures as KTX2 or webp
- Preload fonts, use next/image for all images
- Static poster image fallback for low-end devices
- Verify no layout shift (CLS < 0.05)
Report Lighthouse mobile scores and list anything under 90.
```

**Done when**
- Mobile Lighthouse: Performance, Accessibility, SEO all 90+

---

## Step 15: Accessibility and SEO

**Prompt**

```text
- Semantic HTML landmarks, one h1, logical heading order
- All content readable without WebGL
- Keyboard navigation, visible focus, AA contrast, aria labels
- prefers-reduced-motion: fade-only version, no 3D, no pinning
- Metadata API: title, description, Open Graph and Twitter images
- JSON-LD: Organization and Service
- sitemap.xml and robots.txt
```

---

## Step 16: Analytics

**Prompt**

```text
Add Plausible (preferred) or GA4 behind an env var. Track events:
cta_click (with location), form_submit, scroll_depth (25/50/75/100),
booking_click. Add a cookie-free default if possible.
```

---

## Step 17: QA and deploy

**Checklist**
- [ ] Test on a mid-range Android phone (Chrome) and iPhone Safari
- [ ] Test on slow 4G throttling
- [ ] Test with reduced motion on
- [ ] Test with WebGL disabled
- [ ] Form to n8n webhook works end to end
- [ ] No fake claims anywhere
- [ ] All placeholders replaced (see below)

**Deploy**

```text
Prepare for deployment on Vercel: confirm env vars, set up the custom domain
19xxco.com, enable image optimization, add basic security headers. Write
deployment steps in the README.
```

---

## Placeholders to replace before launch

| Placeholder | Where |
|---|---|
| Cal.com booking URL | `NEXT_PUBLIC_BOOKING_URL` |
| n8n webhook URL | `N8N_WEBHOOK_URL` |
| Analytics domain / ID | env var |
| Open Graph image | `public/` |
| Phone model / textures | `public/models` |
| Real case studies and testimonials | Proof section, once available |
| Privacy and terms text | `/privacy`, `/terms` |

---

## Tips for working

- Start each step in a **new chat**, and attach this file plus only the files that step touches.
- Use Agent mode for steps 1, 4, 5 and 12. Use normal chat for tweaks.
- If the AI adds a dependency not in the stack list, tell it to remove it and use the approved ones.
- Commit after every step so you can roll back.
- Judge quality by feel on a real phone, not only on desktop.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
