interface TwoToneHeadlineProps {
  line1: string;
  line2: string;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "l";
  surface?: "ink" | "bone";
  showStop?: boolean;
  className?: string;
}

export function TwoToneHeadline({
  line1,
  line2,
  as: Tag = "h2",
  size = "xl",
  surface = "ink",
  showStop = true,
  className = "",
}: TwoToneHeadlineProps) {
  const sizeClass = size === "xl" ? "type-display-xl" : "type-display-l";
  const line1Color = surface === "bone" ? "text-ink" : "text-bone";

  return (
    <Tag className={`${sizeClass} ${className}`}>
      <span className={`block ${line1Color}`}>{line1}</span>
      <span className="block text-signal">
        {line2}
        {showStop && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[0.14em] w-[0.14em] bg-signal align-baseline"
          />
        )}
      </span>
    </Tag>
  );
}
