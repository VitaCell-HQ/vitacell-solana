"use client";

import { useState } from "react";
import { ArrowRight, Check, AlertCircle } from "lucide-react";
import { track } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmed = email.trim();
    // Minimal email shape check — server-side will do the real work later.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    track("cta_final_waitlist_submit", { email: trimmed });

    // Simulated submit. Replace with fetch('/api/waitlist', ...) when backend is ready.
    await new Promise((r) => setTimeout(r, 700));
    setStatus("success");
  }

  return (
    <section
      id="waitlist"
      className="border-b-4 border-ink bg-neon/20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="font-display text-sm uppercase tracking-[0.2em] text-ink/60">
          07 / Waitlist
        </span>
        <h2 className="h-display mt-3 text-5xl sm:text-6xl lg:text-7xl">
          Join the <span className="bg-ink px-2 text-cream">waitlist.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink/80">
          Be first when VitaCell launches on iOS, Android, and desktop. No
          spam — just a single launch email.
        </p>

        <div className="mx-auto mt-10 max-w-2xl">
          {status === "success" ? (
            <div
              className="brutal-tile flex flex-col items-center gap-3 bg-neon p-8"
              role="status"
              aria-live="polite"
            >
              <div className="flex h-14 w-14 items-center justify-center border-4 border-ink bg-cream">
                <Check className="h-6 w-6" />
              </div>
              <p className="font-display text-2xl uppercase tracking-tight">
                Thank you!
              </p>
              <p className="text-base text-ink/80">
                We&apos;ll notify you when VitaCell is ready.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="brutal-tile flex flex-col gap-3 bg-cream-soft p-3 sm:flex-row sm:items-stretch sm:gap-0 sm:p-0"
              noValidate
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@battery.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                disabled={status === "submitting"}
                className="w-full bg-cream-soft px-4 py-4 font-sans text-base text-ink outline-none placeholder:text-ink/40 sm:flex-1 sm:border-r-4 sm:border-ink"
                required
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-neon !shadow-none border-0 sm:!border-l-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Submitting…" : "Submit"}
                {status !== "submitting" && (
                  <ArrowRight className="h-4 w-4" />
                )}
              </button>
            </form>
          )}

          {status === "error" && error && (
            <p
              className="mt-3 flex items-center justify-center gap-2 text-sm text-ink"
              role="alert"
            >
              <AlertCircle className="h-4 w-4" />
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
