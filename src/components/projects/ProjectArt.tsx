import type { ProjectIdentity } from "@/content/projects";

interface ProjectArtProps {
  identity: ProjectIdentity;
  liveUrl?: string | null;
}

/**
 * Distinct, original SVG/CSS visual identity motif for each of the 5 approved projects.
 * Strictly decorative (aria-hidden) — never invents stats or fake features.
 */
export function ProjectArt({ identity, liveUrl }: ProjectArtProps) {
  switch (identity) {
    case "ledger":
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-4 border-y border-line py-3"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-signal text-[9px] font-mono text-signal-hi">
              LIVE
            </span>
            <div>
              <p className="type-mono text-[10px] text-bone">
                SUPPLY MANIFEST // LEDGER
              </p>
              <p className="type-mono text-[9px] text-ash">
                {liveUrl ? liveUrl.replace(/^https?:\/\//, "") : "COMMERCIAL WEB"}
              </p>
            </div>
          </div>
          {/* Barcode strip SVG */}
          <svg
            viewBox="0 0 96 24"
            className="h-6 w-24 shrink-0 text-bone/70"
            fill="currentColor"
          >
            <rect x="0" y="0" width="2" height="24" />
            <rect x="4" y="0" width="4" height="24" />
            <rect x="11" y="0" width="1.5" height="24" />
            <rect x="15" y="0" width="3" height="24" />
            <rect x="21" y="0" width="2" height="24" />
            <rect x="26" y="0" width="5" height="24" />
            <rect x="34" y="0" width="1.5" height="24" />
            <rect x="38" y="0" width="3" height="24" />
            <rect x="44" y="0" width="2" height="24" />
            <rect x="50" y="0" width="4" height="24" />
            <rect x="57" y="0" width="1.5" height="24" />
            <rect x="62" y="0" width="3" height="24" />
            <rect x="68" y="0" width="2" height="24" />
            <rect x="74" y="0" width="4" height="24" />
            <rect x="81" y="0" width="1.5" height="24" />
            <rect x="86" y="0" width="3" height="24" />
            <rect x="92" y="0" width="4" height="24" />
          </svg>
        </div>
      );

    case "hud":
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-4 border-y border-signal/40 bg-oxblood/50 px-3 py-3"
        >
          <div className="flex items-center gap-3">
            {/* Tactical reticle SVG */}
            <svg
              viewBox="0 0 36 36"
              className="h-9 w-9 shrink-0 text-signal"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <circle cx="18" cy="18" r="14" strokeOpacity="0.45" />
              <circle cx="18" cy="18" r="7" />
              <line x1="18" y1="0" x2="18" y2="8" />
              <line x1="18" y1="28" x2="18" y2="36" />
              <line x1="0" y1="18" x2="8" y2="18" />
              <line x1="28" y1="18" x2="36" y2="18" />
              <circle cx="18" cy="18" r="1.5" fill="currentColor" />
            </svg>
            <div>
              <p className="type-mono text-[10px] text-bone">
                TACTICAL HUD // WEB + ANDROID
              </p>
              <p className="type-mono text-[9px] text-signal-hi">
                OPERATIONAL SECURITY INTERFACE
              </p>
            </div>
          </div>
          <span className="type-mono text-[10px] text-ash">[ DUAL PLATFORM ]</span>
        </div>
      );

    case "receipt":
      return (
        <div
          aria-hidden="true"
          className="border border-bone/20 bg-bone px-4 py-3 text-ink"
        >
          <div className="flex items-center justify-between border-b border-dashed border-ink/35 pb-2">
            <span className="type-mono text-[10px] font-medium text-ink">
              THERMAL RECEIPT // POS
            </span>
            <span className="type-mono text-[10px] text-signal-deep">
              ANDROID APP
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="type-mono text-[9px] text-ash-dark">
              BILLING · ORDERS · INVENTORY
            </span>
            <span className="type-mono text-[9px] text-ink">--- ---</span>
          </div>
        </div>
      );

    case "route":
      return (
        <div
          aria-hidden="true"
          className="border-y border-line py-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="type-mono text-[10px] text-bone">
              ROUTE &amp; VELOCITY // BOOKING FLOW
            </span>
            <span className="type-mono text-[9px] text-signal-hi">
              A ⟶ B
            </span>
          </div>
          <svg
            viewBox="0 0 320 26"
            className="h-6 w-full text-signal"
            fill="none"
          >
            <path
              d="M6 18 C 70 18, 88 6, 160 12 C 232 18, 250 8, 314 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="6" cy="18" r="3.5" fill="currentColor" />
            <circle cx="160" cy="12" r="3" fill="#EFEDDF" />
            <circle cx="314" cy="8" r="3.5" fill="currentColor" />
          </svg>
        </div>
      );

    case "blueprint":
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-4 border border-bone/20 bg-graphite/70 px-3.5 py-3"
        >
          <div>
            <p className="type-mono text-[10px] text-bone">
              ARCHITECTURAL BLUEPRINT // REAL ESTATE
            </p>
            <p className="type-mono text-[9px] text-ash">
              ELEVATION · PLAN · DIGITAL PRESENCE
            </p>
          </div>
          <svg
            viewBox="0 0 64 28"
            className="h-7 w-16 shrink-0 text-bone/75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <rect x="2" y="4" width="60" height="20" />
            <line x1="24" y1="4" x2="24" y2="24" />
            <line x1="44" y1="4" x2="44" y2="16" />
            <line x1="24" y1="16" x2="62" y2="16" />
            <path d="M24 12 A 4 4 0 0 1 28 16" stroke="#E5251A" />
          </svg>
        </div>
      );
  }
}
