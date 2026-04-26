# VitaCell — Architecture notes

## Today (landing page only)

A static Next.js 15 site rendered with the App Router. Pages are server
components except where interactivity is required. No database, no auth, no
backend yet — the waitlist form is a simulated submit that will move to a real
endpoint once `backend/` exists.

```
[Browser] ──► [Next.js (frontend/)]
                 │
                 ├── Server-rendered HTML (most sections)
                 ├── Client islands: Nav, Hero, Waitlist, AnimatedBattery
                 └── Static assets via /public
```

## Tomorrow

```
[Browser]
  │
  ▼
[Next.js (frontend/)] ──► [Backend API (backend/)]
                              │
                              ├── /api/waitlist  (POST email → store)
                              ├── /api/health    (battery health ingest)
                              └── /api/sync      (phone/laptop/EV agents)
                                       │
                                       ▼
                              [Postgres]   [Solana program (passport)]
```

### Component clients

- **Mobile (iOS / Android)** — lightweight background agent that reports
  charge events to `/api/health` and receives nudge config.
- **Desktop (macOS / Windows)** — menu-bar companion with the same protocol.
- **EV integrations** — OAuth-style connectors (Tesla, Rivian, Polestar)
  proxied through the backend so credentials never touch the device.

### Onchain Battery Passport (Solana)

Long-term, the goal is for users to own their battery health history as an
SPL-style record on Solana. The backend mirrors authoritative state; the chain
is the portable, user-owned layer. Out of scope for v1.

## Why these choices

- **Next.js + Tailwind** — fastest path from design to production for a
  brutalist marketing page; great Core Web Vitals out of the box.
- **App Router + RSC** — most sections are static markup, so server components
  keep the JS payload tiny. Only `Nav`, `Hero`, `Waitlist`, and the animated
  battery widget ship to the client.
- **Lucide for icons** — tree-shakable, consistent stroke weight, no SVG
  hand-maintenance.
- **next/font** — no FOUT, fonts are inlined and self-hosted automatically.
