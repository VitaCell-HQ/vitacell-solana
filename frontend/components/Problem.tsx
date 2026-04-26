import { BatteryWarning, BatteryLow, Wallet } from "lucide-react";

const cards = [
  {
    icon: BatteryWarning,
    stat: "80%+",
    title: "Over-charging",
    body: "Sitting at 100% for hours stresses lithium cells. Most people do it every single night.",
  },
  {
    icon: BatteryLow,
    stat: "<20%",
    title: "Deep discharges",
    body: "Letting the battery run flat before charging shortens its lifespan dramatically.",
  },
  {
    icon: Wallet,
    stat: "$129+",
    title: "Costly replacements",
    body: "A worn-out phone battery means a service trip — or worse, a brand-new device.",
  },
];

export function Problem() {
  return (
    <section
      id="problem"
      className="border-b-4 border-ink bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
            01 / The Problem
          </span>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl lg:text-6xl">
            Your battery is{" "}
            <span className="bg-ink px-2 text-cream">dying faster</span> than
            you think.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {cards.map(({ icon: Icon, ...c }) => (
            <article
              key={c.title}
              className="brutal-tile flex flex-col gap-4 p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center border-4 border-ink bg-neon">
                <Icon className="h-6 w-6" />
              </div>
              <div className="font-display text-5xl tracking-tight">
                {c.stat}
              </div>
              <h3 className="font-display text-xl uppercase tracking-tight">
                {c.title}
              </h3>
              <p className="text-base leading-relaxed text-ink/80">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
