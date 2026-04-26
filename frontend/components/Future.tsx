import { Smartphone, Laptop, Car } from "lucide-react";

const cards = [
  {
    icon: Smartphone,
    label: "Phone",
    body: "Live now. iOS & Android lightweight client with smart 80/20 alerts.",
    badge: "v1",
    bg: "bg-cream-soft",
  },
  {
    icon: Laptop,
    label: "Laptop",
    body: "macOS & Windows menu-bar companion. Charge limits, sleep-aware nudges.",
    badge: "Beta",
    bg: "bg-neon/30",
  },
  {
    icon: Car,
    label: "EV",
    body: "Connect your Tesla, Rivian, or Polestar. Optimal charging windows + state-of-health.",
    badge: "Soon",
    bg: "bg-ink text-cream",
  },
];

export function Future() {
  return (
    <section
      id="future"
      className="border-b-4 border-ink bg-cream-soft py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
            06 / Future
          </span>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl lg:text-6xl">
            More than a <span className="bg-ink px-2 text-cream">phone app</span>.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {cards.map(({ icon: Icon, ...c }) => (
            <article
              key={c.label}
              className={`brutal-tile flex flex-col gap-5 p-6 sm:p-8 ${c.bg}`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center border-4 border-ink ${
                    c.bg.includes("ink") ? "bg-neon" : "bg-cream"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span
                  className={`border-2 border-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ${
                    c.bg.includes("ink") ? "bg-cream text-ink" : "bg-ink text-cream"
                  }`}
                >
                  {c.badge}
                </span>
              </div>
              <h3 className="font-display text-3xl uppercase tracking-tight">
                {c.label}
              </h3>
              <p className="text-base leading-relaxed opacity-90">{c.body}</p>
            </article>
          ))}
        </div>

        {/* Solana tease */}
        <div className="brutal-tile mt-10 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex flex-col gap-2">
            <span className="font-display text-xs uppercase tracking-[0.2em] text-ink/60">
              Coming soon
            </span>
            <p className="font-display text-2xl uppercase tracking-tight sm:text-3xl">
              Earn points → Own your data on{" "}
              <span className="bg-neon px-2">Solana</span>
            </p>
          </div>
          <span className="border-4 border-ink bg-ink px-3 py-1.5 font-display text-xs uppercase tracking-widest text-neon">
            Onchain Battery Passport
          </span>
        </div>
      </div>
    </section>
  );
}
