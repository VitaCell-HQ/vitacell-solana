import { BatteryIcon } from "./ui/BatteryIcon";

const cols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how" },
      { label: "Future", href: "#future" },
      { label: "Waitlist", href: "#waitlist" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_2fr_1fr] lg:px-8">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <BatteryIcon className="h-5 w-9" />
            <span className="font-display text-2xl font-bold uppercase tracking-tight">
              VitaCell
            </span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/70">
            Smart daily habits and alerts that protect your phone, laptop &amp;
            EV battery — without draining your battery.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-display text-sm uppercase tracking-[0.2em] text-neon">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-cream/80 transition-colors hover:text-neon"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display text-sm uppercase tracking-[0.2em] text-neon">
            Follow
          </h4>
          <a
            href="https://twitter.com/akanimoh__"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border-4 border-neon bg-ink px-3 py-2 font-display text-sm uppercase tracking-widest text-neon transition-colors hover:bg-neon hover:text-ink"
          >
            @akanimoh__
          </a>
        </div>
      </div>

      <div className="border-t-4 border-cream/20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs uppercase tracking-widest text-cream/60 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} VitaCell. All rights reserved.</p>
          <p>Made for batteries that deserve better.</p>
        </div>
      </div>
    </footer>
  );
}
