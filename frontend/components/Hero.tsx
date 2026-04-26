"use client";

import { ArrowRight, Play, BatteryCharging, Sparkles } from "lucide-react";
import { AnimatedBattery } from "./ui/AnimatedBattery";
import { track } from "@/lib/analytics";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-4 border-ink bg-cream bg-grain"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        {/* Left: copy + CTAs */}
        <div className="flex flex-col gap-8">
          <span className="inline-flex w-fit items-center gap-2 border-4 border-ink bg-cream-soft px-3 py-1.5 font-display text-xs uppercase tracking-[0.2em] shadow-brutal-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Battery health, made daily
          </span>

          <h1 className="h-display text-5xl text-ink sm:text-6xl lg:text-7xl">
            Keep your battery{" "}
            <span className="relative inline-block">
              <span className="relative z-10">alive</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-neon" />
            </span>{" "}
            longer.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink/80">
            Smart daily habits and alerts that protect your phone, laptop &amp; EV
            battery — without draining your battery.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#waitlist"
              onClick={() => track("cta_hero_waitlist")}
              className="btn-neon"
            >
              Join Waitlist <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how"
              onClick={() => track("cta_hero_demo")}
              className="btn-outline"
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </a>
          </div>

          <div className="mt-2 flex items-center gap-3 text-sm text-ink/70">
            <BatteryCharging className="h-4 w-4" />
            <span>
              <strong className="font-semibold text-ink">2,400+</strong> people
              already on the waitlist
            </span>
          </div>
        </div>

        {/* Right: brutal hero tile */}
        <div className="relative">
          <div className="brutal-tile relative overflow-hidden p-6 sm:p-8">
            {/* Decorative scribble */}
            <div className="absolute -right-6 -top-6 h-20 w-20 rotate-12 border-4 border-ink bg-neon" />
            <div className="relative flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm uppercase tracking-[0.2em]">
                  Battery Status
                </span>
                <span className="border-2 border-ink bg-cream px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                  Live
                </span>
              </div>

              <AnimatedBattery />

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { v: "92%", l: "Health" },
                  { v: "12d", l: "Streak" },
                  { v: "0.4%", l: "Drain" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="border-4 border-ink bg-cream p-3 text-center"
                  >
                    <div className="font-display text-2xl">{s.v}</div>
                    <div className="text-[11px] uppercase tracking-widest text-ink/70">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t-4 border-ink pt-4">
                <span className="text-sm text-ink/70">Next alert in</span>
                <span className="font-display text-base uppercase">
                  18 min · @ 80%
                </span>
              </div>
            </div>
          </div>

          {/* Stacked back-tile for depth */}
          <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full border-4 border-ink bg-neon" />
        </div>
      </div>
    </section>
  );
}
