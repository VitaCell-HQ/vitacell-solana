"use client";

// Animated battery used inside the hero tile and feature mockup.
// Pure CSS via the `battery-fill` keyframes defined in tailwind.config.ts.
export function AnimatedBattery({
  showLabel = true,
}: {
  showLabel?: boolean;
}) {
  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex h-20 flex-1 items-center border-4 border-ink bg-cream-soft p-1.5">
        <div className="h-full w-full overflow-hidden bg-cream">
          <div className="h-full bg-neon animate-battery-fill" />
        </div>
        {showLabel && (
          <span className="absolute inset-0 flex items-center justify-center font-display text-2xl uppercase tracking-tight text-ink mix-blend-difference invert">
            HEALTHY
          </span>
        )}
      </div>
      <div className="h-10 w-3 border-4 border-ink bg-ink" />
    </div>
  );
}
