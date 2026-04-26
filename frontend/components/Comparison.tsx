import { Check, X } from "lucide-react";

const rows: { label: string; them: string; us: string }[] = [
  {
    label: "Battery monitoring",
    them: "Generic % readouts",
    us: "Health score + cycle tracking",
  },
  {
    label: "Charging guidance",
    them: "None",
    us: "Smart 80/20 alerts",
  },
  {
    label: "Background usage",
    them: "Drains battery to monitor it",
    us: "Less than 0.5% per day",
  },
  {
    label: "Habit building",
    them: "Charts you ignore",
    us: "Streaks you actually keep",
  },
  {
    label: "Multi-device",
    them: "Phone only",
    us: "Phone, laptop, EV (soon)",
  },
];

export function Comparison() {
  return (
    <section className="border-b-4 border-ink bg-cream-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
            04 / Why different
          </span>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl lg:text-6xl">
            Other apps <span className="text-ink/40">vs</span> VitaCell
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Them */}
          <div className="brutal-tile p-6 sm:p-8">
            <header className="mb-6 flex items-center justify-between border-b-4 border-ink pb-4">
              <h3 className="font-display text-2xl uppercase">Generic apps</h3>
              <span className="flex h-10 w-10 items-center justify-center border-4 border-ink bg-cream">
                <X className="h-5 w-5" />
              </span>
            </header>
            <ul className="space-y-3">
              {rows.map((r) => (
                <li
                  key={r.label}
                  className="flex items-start gap-3 border-b border-ink/15 pb-3 last:border-0"
                >
                  <X className="mt-1 h-4 w-4 shrink-0 text-ink/40" />
                  <div>
                    <div className="font-display text-sm uppercase tracking-wider">
                      {r.label}
                    </div>
                    <div className="text-sm text-ink/70">{r.them}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Us */}
          <div className="brutal-tile bg-neon/20 p-6 sm:p-8">
            <header className="mb-6 flex items-center justify-between border-b-4 border-ink pb-4">
              <h3 className="font-display text-2xl uppercase">VitaCell</h3>
              <span className="flex h-10 w-10 items-center justify-center border-4 border-ink bg-neon">
                <Check className="h-5 w-5" />
              </span>
            </header>
            <ul className="space-y-3">
              {rows.map((r) => (
                <li
                  key={r.label}
                  className="flex items-start gap-3 border-b border-ink/15 pb-3 last:border-0"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0" />
                  <div>
                    <div className="font-display text-sm uppercase tracking-wider">
                      {r.label}
                    </div>
                    <div className="text-sm text-ink/80">{r.us}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
