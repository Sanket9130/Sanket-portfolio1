import type { ReactNode } from "react";

export interface SpecRow {
  label: string;
  value: ReactNode;
}

interface SpecTableProps {
  rows: SpecRow[];
  surface?: "ink" | "bone";
  className?: string;
}

export function SpecTable({
  rows,
  surface = "ink",
  className = "",
}: SpecTableProps) {
  const labelColor = surface === "bone" ? "text-ash-dark" : "text-ash";
  const valueColor = surface === "bone" ? "text-ink" : "text-bone";
  const leaderColor = surface === "bone" ? "text-ink/25" : "text-line";

  return (
    <dl className={`flex flex-col gap-3.5 ${className}`}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3"
        >
          <dt className={`type-mono shrink-0 ${labelColor}`}>{row.label}</dt>
          <span
            aria-hidden="true"
            className={`dotted-leader hidden h-px flex-1 sm:block ${leaderColor}`}
          />
          <dd className={`font-sans text-sm font-medium sm:text-right ${valueColor}`}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
