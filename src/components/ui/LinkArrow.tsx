import Link from "next/link";

interface LinkArrowProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  surface?: "ink" | "bone";
  className?: string;
  cursorLabel?: string;
}

export function LinkArrow({
  href,
  children,
  external = false,
  surface = "ink",
  className = "",
  cursorLabel = "OPEN ↗",
}: LinkArrowProps) {
  const textColor =
    surface === "bone"
      ? "text-ink hover:text-signal-deep"
      : "text-bone hover:text-signal-hi";

  const content = (
    <>
      <span>{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="h-3 w-3 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
      </svg>
    </>
  );

  const sharedClass = `group inline-flex items-center gap-2 border-b border-current/30 pb-0.5 type-mono transition-colors hover:border-signal ${textColor} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={sharedClass}
        data-cursor="link"
        data-cursor-label={cursorLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={sharedClass}
      data-cursor="link"
      data-cursor-label={cursorLabel}
    >
      {content}
    </Link>
  );
}
