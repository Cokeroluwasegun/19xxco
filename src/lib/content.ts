/**
 * All site copy lives here so the build stays honest and editable.
 * Rules: no invented clients, testimonials, logos or statistics.
 */

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  headline: ["We automate the", "busywork.", "You scale", "the business."],
  sub: "AI agents, automations, conversion pages and software that handle your orders, replies and follow-ups — built in days, not months.",
  primaryCta: "Book a free automation audit",
  secondaryCta: "See how it works",
  kicker: "AI automation · websites · software",
  meta: [
    { label: "Based in", value: "Lagos, Nigeria" },
    { label: "MVP turnaround", value: "5–10 days" },
    { label: "Average response", value: "~4 hours" },
    { label: "Ways to work", value: "One senior team" },
  ],
} as const;

export const problem = {
  label: "The problem",
  title: "Your business runs on WhatsApp. Your systems don't.",
  body: "Every unanswered message is a sale walking away. The work is real — the tooling hasn't caught up.",
  points: [
    {
      title: "Orders lost in DMs",
      body: "A customer asks for a price, gets distracted, and never comes back. Nobody notices.",
    },
    {
      title: "Replies hours late",
      body: "By the time you respond, they've bought from someone who answered in minutes.",
    },
    {
      title: "Follow-ups in someone's head",
      body: "No queue, no owner, no reminder. Warm leads quietly go cold.",
    },
    {
      title: "Spreadsheets that don't talk",
      body: "Stock, payments and customers live in four places that never agree.",
    },
  ],
  flowLabel: "The loop we build",
  flow: [
    {
      step: "01",
      title: "Customer asks",
      body: "WhatsApp, Instagram, the website — wherever the message lands.",
    },
    {
      step: "02",
      title: "Answer in seconds",
      body: "Price, stock, delivery. No waiting for someone to check.",
    },
    {
      step: "03",
      title: "Order captured",
      body: "Item, address and total recorded — not buried in a chat.",
    },
    {
      step: "04",
      title: "Payment confirmed",
      body: "Receipt and delivery date sent automatically.",
    },
  ],
  line: "Real businesses. Real customers. Real money moving through WhatsApp.",
  turnLead: "One ordered flow.",
  turnAccent: "That's what we build.",
} as const;

export const services = [
  {
    index: "01",
    slug: "ai-automation",
    title: "AI Automation & Integration",
    summary:
      "Agents and workflows that answer, qualify, follow up and keep your systems in sync.",
    capabilities: [
      "Custom AI agents",
      "Workflow automation",
      "WhatsApp automation",
      "API integrations",
      "RAG & assistants",
    ],
  },
  {
    index: "02",
    slug: "software-development",
    title: "Software Development",
    summary:
      "The platforms and backends behind the business — built to be owned, not rented.",
    capabilities: [
      "SaaS platforms",
      "Internal tools",
      "APIs & backends",
      "Data pipelines",
    ],
  },
  {
    index: "03",
    slug: "websites-landing-pages",
    title: "Websites & Landing Pages",
    summary:
      "Pages built to convert, not just to look good: one clear action, fast load, tracked from day one.",
    capabilities: [
      "Conversion landing pages",
      "Marketing sites & storefronts",
      "Web apps",
      "iOS & Android",
    ],
  },
  {
    index: "04",
    slug: "marketing",
    title: "Marketing",
    summary:
      "Positioning, traffic and content that compound — measured against revenue.",
    capabilities: [
      "Brand identity",
      "Performance ads",
      "SEO & content",
      "Social & lifecycle",
    ],
  },
] as const;

export const servicesPhotos = {
  lead: {
    src: "/assets/images/data-centre-technician.jpg",
    alt: "A technician smiling while monitoring systems in a data centre",
  },
  inset: {
    src: "/assets/images/data-centre-admin.jpg",
    alt: "An engineer holding a laptop in a data centre aisle",
  },
} as const;

export const buildShowcase = {
  label: "What we build",
  title: "The whole loop. Not just the chatbot.",
  sub: "A message comes in. A page answers it. A payment lands. Nobody has to remember anything.",
  note: "Screens use illustrative sample data. Your build is scoped to your business.",
  steps: [
    {
      index: "01",
      name: "Automate",
      title: "Replies, orders and follow-ups that run themselves.",
      body: "We map how work actually moves through your business, then connect the tools you already use — WhatsApp, email, Sheets, your accounts — into one flow that answers, qualifies and records.",
      bullets: [
        "WhatsApp and DM automation",
        "Order capture and follow-ups",
        "API and back-office sync",
      ],
    },
    {
      index: "02",
      name: "Convert",
      title: "A page built for one decision.",
      body: "Fast, clear landing pages and websites built around a single action: book the call, place the order, join the list. Copy, layout, forms and tracking included.",
      bullets: [
        "Conversion-first landing pages",
        "Marketing sites and storefronts",
        "Forms, payments and analytics",
      ],
    },
    {
      index: "03",
      name: "Run",
      title: "One screen that tells you the truth.",
      body: "Orders, payments and conversations land in a dashboard you can read on your phone. No spreadsheet archaeology, no end-of-day guesswork.",
      bullets: [
        "Live orders and payments",
        "Stock and delivery status",
        "A weekly view of what sold",
      ],
    },
  ],
  chat: [
    { from: "customer", text: "Hi, do you do a jollof tray for 20 on Saturday?" },
    { from: "system", text: "Yes — the 20-person tray is ₦85,000 with chicken and salad. What time do you need it?" },
    { from: "customer", text: "1pm. Deliver to Lekki." },
    { from: "system", text: "Order #1042 — ₦85,000. Pay here to confirm: pay.19xx.co/1042" },
    { from: "customer", text: "Paid ✅" },
    { from: "system", text: "Payment confirmed. Kitchen starts 7am Saturday — delivery 12:30pm." },
  ],
  page: {
    brand: "Mama Nkechi's",
    eyebrow: "Party trays",
    title: "Jollof for 20",
    price: "₦85,000",
    body: "Smoky jollof, grilled chicken, salad. Cooked fresh, delivered across Lagos.",
    cta: "Order on WhatsApp",
    trust: ["48h notice", "Lagos delivery", "Pay to confirm"],
    note: "Sample storefront",
  },
  dashboard: [
    { label: "Orders today", value: "42", delta: "+18%" },
    { label: "Payments confirmed", value: "₦1.24m", delta: "+12%" },
    { label: "Avg. reply time", value: "8s", delta: "−94%" },
  ],
  order: {
    id: "#1042",
    label: "20-person jollof tray",
    value: "₦85,000",
    status: "Paid",
  },
} as const;

export const processSteps = [
  {
    index: "01",
    name: "Discovery",
    line: "We map the business, users and systems.",
    detail:
      "A working session on how money actually moves through your business — then a written map of where automation pays for itself first.",
  },
  {
    index: "02",
    name: "Strategy",
    line: "A written plan with a measurable outcome.",
    detail:
      "Scope, sequence and the number we're moving. You approve the plan before anything is built.",
  },
  {
    index: "03",
    name: "Design",
    line: "Interfaces and brand systems that are fast and memorable.",
    detail:
      "Flows first, pixels second. Every screen is designed against the real conversation or task it supports.",
  },
  {
    index: "04",
    name: "Build",
    line: "Engineered in-house and shipped iteratively.",
    detail:
      "Short cycles, working software every week. You see it in a real environment, not a slide.",
  },
  {
    index: "05",
    name: "Grow",
    line: "We measure, tune and stay on as a partner.",
    detail:
      "After launch we watch the numbers, fix friction and extend the system as the business changes.",
  },
] as const;

export const proof = {
  label: "Proof",
  title: "Big teams don't need more tools.",
  titleMuted: "They need fewer manual steps.",
  body: "Every workaround costs more the bigger the team gets. Orders retyped into a second system, enquiries answered by hand, follow-ups living in one person's head — none of it looks urgent until you add headcount. We find those seams and take the manual work out.",
  stats: [
    {
      value: 5,
      prefix: "",
      suffix: "–10 days",
      label: "MVP turnaround",
      note: "From approved scope to working software.",
    },
    {
      value: 4,
      prefix: "~",
      suffix: " hr",
      label: "Average response",
      note: "Async by default, across time zones.",
    },
  ],
  facts: [
    {
      title: "Full-stack, one team",
      body: "Design, engineering and automation under one roof — no handoffs to chase.",
    },
    {
      title: "Fits the stack you run",
      body: "WhatsApp, your CRM, payments, spreadsheets. We connect what already works instead of forcing a migration.",
    },
    {
      title: "You own the build",
      body: "Code, accounts and data stay in your name. Handover is part of the job.",
    },
    {
      title: "Fixed scope, fixed price",
      body: "The first build is quoted in writing before work starts. No open-ended retainer.",
    },
  ],
  photo: {
    src: "/assets/images/support-floor.jpg",
    alt: "Illustrative stock photo: customer support agents working at desks in an open-plan office",
    line: "We build for both small teams and large-scale teams.",
  },
} as const;

export const caseStudies = {
  label: "Case studies",
  title: "The first ones are being written now.",
  body: "We won't borrow logos or invent quotes. As builds ship, we'll publish the brief, the system and the numbers here — with the client's permission.",
  cta: "Be the first case study",
  note: "Client work stays private until launch.",
} as const;

export const faq = {
  label: "Questions",
  title: "What founders ask before the first call.",
  intro:
    "Straight answers to the things that usually come up. If yours isn't here, ask it directly — we reply in about four hours.",
  items: [
    {
      q: "What happens in a free automation audit?",
      a: "A 30-minute working session. You describe how orders, enquiries and follow-ups actually move; we map it live, name the one or two places automation pays for itself first, and send a short written summary. No pitch deck, no obligation.",
    },
    {
      q: "How fast can you ship something real?",
      a: "A conversion landing page usually takes 3–5 working days. A focused automation or MVP takes 5–10 working days once scope and access are settled. Larger platforms are phased so you see working software every week, not at the end.",
    },
    {
      q: "What does a first build cost?",
      a: "Scope decides it. After the audit we send a fixed written quote for the first build, with the deliverables and timeline attached. You approve before anything starts. No open-ended retainer and no surprise invoices.",
    },
    {
      q: "Do you work with businesses outside Nigeria?",
      a: "Yes. We're based in Lagos and work async with founders across Africa, the UK, Europe and North America. Written updates and recorded walkthroughs keep the time-zone gap small.",
    },
    {
      q: "We already have a website and tools. Do we start over?",
      a: "Usually not. Most of the value is in connecting what you already use — WhatsApp, Instagram, Sheets, your payment provider, a CRM — into one flow. We replace something only when it is actively costing you money.",
    },
    {
      q: "Who owns the code, accounts and data?",
      a: "You do. We build in your accounts wherever possible, hand over the repository and documentation at launch, and never hold your customer data hostage. If you want to take the build in-house later, you can.",
    },
    {
      q: "Is NageOS available to buy?",
      a: "Not yet. NageOS is our own WhatsApp operations system for African SMEs and it is still in development. If you need something similar, we scope and build a version around your business rather than selling you an unfinished product.",
    },
    {
      q: "What do you need from us to start?",
      a: "One decision-maker, access to the tools involved, and two or three hours in the first week. We handle the rest and keep the process written down so you always know what is happening.",
    },
  ],
} as const;

export const finalCta = {
  label: "Start here",
  title: "Bring us the messiest part of your business.",
  body: "A free 30-minute audit. We'll map the workflow, show you what can be automated, and tell you honestly if it's worth it.",
  formNote: "No pitch deck. No obligation. Usually a reply within 4 hours.",
} as const;

export const businessTypes = [
  "Retail & e-commerce",
  "Food & hospitality",
  "Logistics & delivery",
  "Health & wellness",
  "Professional services",
  "Startup / tech",
  "Other",
] as const;
