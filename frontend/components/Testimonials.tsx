import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maya O.",
    role: "Designer · Lagos",
    quote:
      "Three months in, my phone health is still 98%. I unplug at 80% without even thinking about it now.",
  },
  {
    name: "Daniel R.",
    role: "Founder · Berlin",
    quote:
      "Finally a battery app that doesn't itself drain my battery. The 20% nudge has saved me on at least four flights.",
  },
  {
    name: "Priya S.",
    role: "EV owner · Bangalore",
    quote:
      "I treat my Tesla like I treat my phone now. The streaks make it weirdly fun to charge correctly.",
  },
];

export function Testimonials() {
  return (
    <section className="border-b-4 border-ink bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
            05 / Loved by users
          </span>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl lg:text-6xl">
            People are{" "}
            <span className="bg-neon px-2">already obsessed</span>.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className={`brutal-tile flex flex-col gap-5 p-6 sm:p-8 ${
                i === 1 ? "lg:translate-y-4" : ""
              }`}
            >
              <Quote className="h-8 w-8" />
              <blockquote className="text-lg leading-relaxed text-ink/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t-4 border-ink pt-4">
                <div className="flex h-10 w-10 items-center justify-center border-4 border-ink bg-neon font-display text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display text-sm uppercase tracking-wider">
                    {t.name}
                  </div>
                  <div className="text-xs text-ink/70">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
