import { Download, Bell, Flame } from "lucide-react";

const steps = [
  {
    n: "1",
    icon: Download,
    title: "Install the app",
    body: "Lightweight install. Runs silently in the background — under 0.5% battery use per day.",
  },
  {
    n: "2",
    icon: Bell,
    title: "Get smart alerts",
    body: "Gentle nudges at 80% to unplug, and at 20% to top up. Built around real battery science.",
  },
  {
    n: "3",
    icon: Flame,
    title: "Build daily streaks",
    body: "Track your habits, watch your battery health score climb, and beat your past self.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="border-b-4 border-ink bg-cream-soft py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
            02 / How it works
          </span>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl lg:text-6xl">
            How VitaCell{" "}
            <span className="underline decoration-neon decoration-[6px] underline-offset-4">
              works
            </span>
            .
          </h2>
        </div>

        <ol className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {steps.map(({ icon: Icon, ...s }) => (
            <li
              key={s.n}
              className="brutal-tile relative flex flex-col gap-5 p-6 sm:p-8"
            >
              {/* Big numbered chunky badge */}
              <div className="absolute -left-3 -top-6 flex h-14 w-14 items-center justify-center border-4 border-ink bg-ink font-display text-3xl text-neon shadow-brutal-sm">
                {s.n}
              </div>

              <div className="mt-6 flex h-14 w-14 items-center justify-center border-4 border-ink bg-cream">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="font-display text-2xl uppercase tracking-tight">
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-ink/80">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
