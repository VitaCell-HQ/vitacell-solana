// Inline battery SVG used in the nav wordmark — kept small and dependency-free.
export function BatteryIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 18"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="16"
        rx="2"
        fill="#F8F4E9"
        stroke="#0A0A0A"
        strokeWidth="2"
      />
      <rect x="28" y="6" width="3" height="6" rx="1" fill="#0A0A0A" />
      <rect x="3" y="3" width="16" height="12" rx="1" fill="#39FF14" />
    </svg>
  );
}
