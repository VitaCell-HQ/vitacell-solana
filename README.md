# VitaCell

> Keep your battery alive longer.

VitaCell is a battery health habit app for phones, laptops, and (soon) EVs.
This repo houses the marketing landing page and will host the product backend
as it comes online.

## Repo layout

```
vitacell/
├── frontend/   # Next.js 15 landing page (App Router, TypeScript, Tailwind)
├── backend/    # Reserved for the future API / waitlist service
├── docs/       # Architecture notes, design notes
├── PROJECT-STRUCTURE.md
└── README.md
```

See [`PROJECT-STRUCTURE.md`](./PROJECT-STRUCTURE.md) for a full file-by-file
breakdown.

## Quick start

```bash
cd frontend
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

All run from `frontend/`:

| Script          | What it does                             |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the Next.js dev server (port 3000) |
| `npm run build` | Production build                         |
| `npm run start` | Start the production server              |
| `npm run lint`  | Lint with Next.js defaults               |

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (with a brutal-shadow / neon theme extension)
- **Lucide React** icons
- **next/font** for `Space Grotesk` (display) and `Inter` (body)

Animations are pure CSS keyframes (defined in `tailwind.config.ts`) to keep
the bundle lean — Framer Motion can be added later if richer motion is needed.

## Design system

- Cream `#F8F4E9` background
- Vibrant neon `#39FF14` accents
- Black `#0A0A0A` 4px borders + hard offset shadows (`8px 8px 0 0`)
- Bold condensed display headings, clean body type

Reusable utility classes live in [`frontend/app/globals.css`](frontend/app/globals.css):
`brutal-tile`, `brutal-tile-sm`, `btn-neon`, `btn-outline`, `h-display`.

## Contributing

1. Branch off `main`: `git checkout -b feat/your-thing`
2. Keep components small and colocated by section in `frontend/components/`
3. Run `npm run build` before pushing
4. Open a PR — keep the description short and specific

## Roadmap

- [x] Landing page (this repo)
- [ ] Waitlist API (`backend/`) — wire `Waitlist.tsx` to a real endpoint
- [ ] Mobile clients (iOS, Android)
- [ ] Desktop companion (macOS, Windows)
- [ ] EV integrations (Tesla, Rivian, Polestar)
- [ ] Onchain Battery Passport on Solana

## License

Proprietary © VitaCell. All rights reserved.
