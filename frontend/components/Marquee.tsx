// Marquee ticker — duplicates content twice and translates -50% so the loop is seamless.
const items = [
  "Battery Health",
  "Smart Alerts",
  "Zero Drain",
  "Longer Life",
  "Build Habits",
  "Daily Streaks",
  "Phone · Laptop · EV",
];

export function Marquee() {
  return (
    <section
      aria-hidden="true"
      className="border-b-4 border-ink bg-ink py-4 text-cream"
    >
      <div className="no-scrollbar flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee gap-10 whitespace-nowrap pr-10 font-display text-2xl uppercase tracking-widest sm:text-3xl">
          {[...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              <span>{t}</span>
              <span className="text-neon">●</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
