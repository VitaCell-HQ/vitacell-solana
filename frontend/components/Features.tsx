import { Zap, Flame, Feather } from "lucide-react";
import { AnimatedBattery } from "./ui/AnimatedBattery";

const stats = [
  { l: "Battery Health", v: "92%", d: "+3% this month" },
  { l: "Cycle Count", v: "184", d: "Healthy range" },
  { l: "Avg. Top-up", v: "78%", d: "Right on target" },
  { l: "Daily Drain", v: "0.4%", d: "From VitaCell" },
];

const mini = [
  {
    icon: Zap,
    title: "Smart Alerts",
    body: "Context-aware nudges based on charge speed, temperature, and your habits.",
    tint: "bg-neon/30",
  },
  {
    icon: Flame,
    title: "Streaks",
    body: "Daily habit streaks that turn battery care into a tiny game you actually play.",
    tint: "bg-cream-soft",
  },
  {
    icon: Feather,
    title: "Featherlight",
    body: "Engineered to use less than 0.5% battery per day. Truly background.",
    tint: "bg-ink text-cream",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="border-b-4 border-ink bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
            03 / Features
          </span>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl lg:text-6xl">
            Built like a tank.{" "}
            <span className="bg-neon px-2">Smart like a doctor.</span>
          </h2>
        </div>

        {/* Dashboard mockup */}
        <div className="brutal-tile relative grid gap-6 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm uppercase tracking-[0.2em]">
                Dashboard · Today
              </span>
              <span className="border-2 border-ink bg-neon px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                Healthy
              </span>
            </div>

            <AnimatedBattery />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.l}
                  className="border-4 border-ink bg-cream-soft p-3"
                >
                  <div className="text-[10px] uppercase tracking-widest text-ink/60">
                    {s.l}
                  </div>
                  <div className="mt-1 font-display text-2xl">{s.v}</div>
                  <div className="text-[11px] text-ink/70">{s.d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats table */}
          <div className="border-4 border-ink bg-cream-soft p-5">
            <h3 className="font-display text-base uppercase tracking-[0.18em]">
              Last 7 days
            </h3>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b-2 border-ink/40 text-left text-[11px] uppercase tracking-widest text-ink/60">
                  <th className="py-2">Day</th>
                  <th>Top-up</th>
                  <th>Streak</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Mon", "82%", "✓"],
                  ["Tue", "79%", "✓"],
                  ["Wed", "81%", "✓"],
                  ["Thu", "76%", "✓"],
                  ["Fri", "84%", "✓"],
                  ["Sat", "78%", "✓"],
                  ["Sun", "80%", "✓"],
                ].map(([d, t, s]) => (
                  <tr key={d} className="border-b border-ink/15">
                    <td className="py-2 font-display">{d}</td>
                    <td>{t}</td>
                    <td className="text-neon-soft">{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mini feature cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {mini.map(({ icon: Icon, ...m }) => (
            <article
              key={m.title}
              className={`brutal-tile flex flex-col gap-3 p-6 sm:p-8 ${m.tint}`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center border-4 border-ink ${
                  m.tint.includes("ink") ? "bg-neon" : "bg-ink text-neon"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl uppercase tracking-tight">
                {m.title}
              </h3>
              <p className="text-base leading-relaxed opacity-90">{m.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
