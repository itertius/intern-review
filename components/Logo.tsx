/** A speech bubble in orbit: one rocket-orange moon circling a review. */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <circle cx="16" cy="16" r="12" stroke="#b8c2da" strokeWidth="1.4" opacity=".55" />
      <path d="M10 11.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-4.2L12.6 22v-3h-.6a2 2 0 0 1-2-2z" fill="#eef2ff" opacity=".9" />
      <circle cx="24.5" cy="7.5" r="3.2" fill="#fb923c" />
    </svg>
  );
}
