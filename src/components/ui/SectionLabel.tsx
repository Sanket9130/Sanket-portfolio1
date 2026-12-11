interface SectionLabelProps {
  index: string;
  label: string;
  surface?: "ink" | "bone";
  className?: string;
}

export function SectionLabel({
  index,
  label,
  surface = "ink",
  className = "",
}: SectionLabelProps) {
  const accent = surface === "bone" ? "text-signal-deep" : "text-signal-hi";
  const muted = surface === "bone" ? "text-ash-dark" : "text-ash";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`type-mono font-medium ${accent}`}>[{index}]</span>
      <span
        aria-hidden="true"
        className={`h-px w-6 ${surface === "bone" ? "bg-ink/30" : "bg-line"}`}
      />
      <span className={`type-mono ${muted}`}>{label}</span>
    </div>
  );
}
