# Project structure

```
vitacell/
├── README.md                      # Top-level overview & quick start
├── PROJECT-STRUCTURE.md           # This file
├── .gitignore                     # Standard Next + node ignores
│
├── frontend/                      # Next.js 15 landing page (App Router)
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.ts
│   ├── postcss.config.js
│   ├── tailwind.config.ts
│   ├── next-env.d.ts
│   │
│   ├── app/                       # App Router entry
│   │   ├── layout.tsx             # Root layout + fonts (Space Grotesk + Inter)
│   │   ├── page.tsx               # Landing page composition
│   │   └── globals.css            # Tailwind + brutal utility classes
│   │
│   ├── components/                # Section components (one file per section)
│   │   ├── Nav.tsx                # Sticky nav, mobile drawer, neon CTA
│   │   ├── Hero.tsx               # Headline, CTAs, animated battery tile
│   │   ├── Marquee.tsx            # Horizontal scrolling ticker
│   │   ├── Problem.tsx            # 3 brutal stat cards
│   │   ├── HowItWorks.tsx         # 3 numbered steps
│   │   ├── Features.tsx           # Dashboard mockup + 3 mini features
│   │   ├── Comparison.tsx         # Generic apps vs VitaCell
│   │   ├── Testimonials.tsx       # 3 quote cards
│   │   ├── Future.tsx             # Phone / Laptop / EV + Solana tease
│   │   ├── Waitlist.tsx           # Email form with success/error states
│   │   ├── Footer.tsx             # Dark footer with links + social
│   │   └── ui/                    # Tiny shared primitives
│   │       ├── BatteryIcon.tsx    # Inline SVG battery
│   │       └── AnimatedBattery.tsx# CSS-animated battery fill widget
│   │
│   ├── lib/                       # Framework-agnostic helpers
│   │   ├── analytics.ts           # track() shim + AnalyticsEvent union
│   │   └── cn.ts                  # Classname joiner
│   │
│   └── public/
│       └── images/
│           └── README.md          # Drop hero-battery.jpg + product art here
│
├── backend/                       # Reserved for the future waitlist API
│   └── README.md
│
└── docs/
    ├── architecture.md            # System design notes
    └── design-notes.md            # Visual / UX design decisions
```

## Where to add things

- **A new section on the landing page** → new file in `frontend/components/`,
  then import + drop into `frontend/app/page.tsx` in the right order.
- **A shared button / badge** → `frontend/components/ui/`.
- **A helper function** → `frontend/lib/`.
- **A static asset** → `frontend/public/images/` and reference with
  `<Image src="/images/foo.jpg" />`.
- **The waitlist API** → `backend/` (Node/Express, Hono, or a Next.js route
  handler under `frontend/app/api/waitlist/route.ts` if we keep it monolithic).

## Conventions

- **Components are server components by default.** Add `"use client"` only
  when a component uses state, effects, or browser APIs (currently: `Nav`,
  `Hero`, `Waitlist`, `AnimatedBattery`).
- **Styling lives in Tailwind classes.** Reusable patterns are extracted into
  `@layer components` blocks in `globals.css` (`btn-neon`, `brutal-tile`, …).
- **Smooth scroll** is enabled globally via `html { scroll-behavior: smooth }`
  and section IDs (`#problem`, `#how`, `#features`, `#future`, `#waitlist`).
- **Analytics events** are funneled through `lib/analytics.ts` so we can swap
  in Plausible / PostHog / GA without touching components.
