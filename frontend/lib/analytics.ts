// Lightweight analytics shim. Wire to Plausible / PostHog / GA later.
// For now we only log so CTA wiring is testable in dev tools.

export type AnalyticsEvent =
  | "cta_hero_waitlist"
  | "cta_hero_demo"
  | "cta_nav_get_vitacell"
  | "cta_final_waitlist_submit"
  | "nav_link_click";

export function track(event: AnalyticsEvent, props?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line no-console
  console.log("[analytics]", event, props ?? {});
}
