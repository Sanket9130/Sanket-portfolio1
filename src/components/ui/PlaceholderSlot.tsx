interface PlaceholderSlotProps {
  label: string;
  surface?: "ink" | "bone";
  className?: string;
}

/**
 * Clearly marked editorial placeholder for unsupplied user content.
 * Guarantees we never invent contact details, features, metrics, or screenshots.
 */
export function PlaceholderSlot({
  label,
  surface = "ink",
  className = "",
}: PlaceholderSlotProps) {
  const styles =
    surface === "bone"
      ? "border-ink/30 text-ash-dark"
      : "border-line text-ash";

  return (
    <span
      className={`type-mono inline-flex items-center gap-2 border border-dashed px-2.5 py-1 text-[11px] ${styles} ${className}`}
    >
      <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
      <span>PENDING: {label}</span>
    </span>
  );
}
