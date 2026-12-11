import type { ProjectIdentity } from "@/content/projects";

interface ProjectStageBackdropProps {
  identity: ProjectIdentity;
}

/**
 * Decorative project-specific technical grid & visual atmosphere layer.
 * Purely art-direction (aria-hidden) — never presented as fabricated app UI.
 */
export function ProjectStageBackdrop({ identity }: ProjectStageBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Base subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #EFEDDF 1px, transparent 1px), linear-gradient(to bottom, #EFEDDF 1px, transparent 1px)",
          backgroundSize: identity === "blueprint" ? "36px 36px" : "64px 64px",
        }}
      />

      {identity === "ledger" && (
        <svg
          viewBox="0 0 1200 700"
          className="absolute inset-0 h-full w-full opacity-20"
          fill="none"
        >
          <path
            d="M80 140 H460 L520 200 H980"
            stroke="#E5251A"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <path
            d="M160 560 H620 L680 500 H1120"
            stroke="#EFEDDF"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <circle cx="460" cy="140" r="3" fill="#E5251A" />
          <circle cx="980" cy="200" r="3" fill="#EFEDDF" />
        </svg>
      )}

      {identity === "hud" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 72% 45%, rgba(229, 37, 26, 0.14) 0%, rgba(28, 3, 2, 0.25) 38%, rgba(10, 10, 10, 0) 72%)",
            }}
          />
          <svg
            viewBox="0 0 800 800"
            className="absolute top-1/2 right-[-10%] h-[580px] w-[580px] -translate-y-1/2 opacity-20"
            fill="none"
          >
            <circle cx="400" cy="400" r="340" stroke="#E5251A" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="400" cy="400" r="240" stroke="#EFEDDF" strokeWidth="1" strokeOpacity="0.45" />
            <circle cx="400" cy="400" r="140" stroke="#E5251A" strokeWidth="1" />
            <line x1="400" y1="30" x2="400" y2="770" stroke="#EFEDDF" strokeOpacity="0.2" />
            <line x1="30" y1="400" x2="770" y2="400" stroke="#EFEDDF" strokeOpacity="0.2" />
          </svg>
        </>
      )}

      {identity === "receipt" && (
        <div className="absolute right-10 bottom-14 hidden flex-col items-end gap-1.5 opacity-25 lg:flex">
          <span className="type-mono text-[9px] text-bone">
            TERMINAL // POS-03
          </span>
          <span className="h-px w-32 border-t border-dashed border-bone" />
          <span className="type-mono text-[9px] text-signal-hi">
            ANDROID · HOSPITALITY
          </span>
        </div>
      )}

      {identity === "route" && (
        <svg
          viewBox="0 0 1440 720"
          className="absolute inset-0 h-full w-full opacity-25"
          fill="none"
        >
          <path
            d="M-40 580 C 260 520, 420 260, 760 320 C 1060 370, 1180 180, 1480 140"
            stroke="#E5251A"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <circle cx="760" cy="320" r="5" fill="#E5251A" />
        </svg>
      )}

      {identity === "blueprint" && (
        <svg
          viewBox="0 0 1200 720"
          className="absolute inset-0 h-full w-full opacity-20"
          fill="none"
        >
          <rect x="640" y="90" width="460" height="320" stroke="#EFEDDF" strokeWidth="1" />
          <line x1="820" y1="90" x2="820" y2="410" stroke="#EFEDDF" strokeWidth="1" />
          <line x1="640" y1="260" x2="1100" y2="260" stroke="#E5251A" strokeWidth="1" />
          <line x1="640" y1="68" x2="1100" y2="68" stroke="#EFEDDF" strokeOpacity="0.45" />
        </svg>
      )}
    </div>
  );
}
