"use client";

import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { BatteryIcon } from "./ui/BatteryIcon";
import { track } from "@/lib/analytics";

const links = [
  { href: "#problem", label: "Problem" },
  { href: "#how", label: "How it Works" },
  { href: "#features", label: "Features" },
  { href: "#future", label: "Future" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2"
          aria-label="VitaCell home"
        >
          <BatteryIcon className="h-5 w-9" />
          <span className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
            VitaCell
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => track("nav_link_click", { target: l.href })}
                className="font-display text-sm uppercase tracking-[0.18em] text-ink transition-colors hover:text-neon-soft"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#waitlist"
            onClick={() => track("cta_nav_get_vitacell")}
            className="btn-neon"
          >
            Get VitaCell <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="border-4 border-ink bg-cream-soft p-2 shadow-brutal-sm lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t-4 border-ink bg-cream lg:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => {
                    track("nav_link_click", { target: l.href });
                    setOpen(false);
                  }}
                  className="block border-b-2 border-ink/10 py-3 font-display text-base uppercase tracking-[0.18em] text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#waitlist"
                onClick={() => {
                  track("cta_nav_get_vitacell");
                  setOpen(false);
                }}
                className="btn-neon w-full"
              >
                Get VitaCell <ArrowRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
