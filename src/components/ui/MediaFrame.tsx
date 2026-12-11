import Image from "next/image";
import type { ProjectScreenshot } from "@/content/projects";

interface MediaFrameProps {
  slug: string;
  title: string;
  screenshot?: ProjectScreenshot;
  variant?: "desktop" | "android";
  urlLabel?: string | null;
  className?: string;
}

export function MediaFrame({
  slug,
  title,
  screenshot,
  variant = "desktop",
  urlLabel,
  className = "",
}: MediaFrameProps) {
  if (variant === "android") {
    return (
      <div
        className={`relative mx-auto w-[250px] sm:w-[272px] ${className}`}
        data-cursor="case"
        data-cursor-label="ANDROID"
      >
        {/* Sculpted Android Hardware Frame */}
        <div className="relative border border-bone/25 bg-ink p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
          {/* Hardware side buttons */}
          <span
            aria-hidden="true"
            className="absolute top-20 -right-[3px] h-10 w-[2px] bg-bone/35"
          />
          <span
            aria-hidden="true"
            className="absolute top-36 -right-[3px] h-6 w-[2px] bg-bone/35"
          />

          {/* Top bezel / camera dot */}
          <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
            <span className="type-mono text-[9px] text-ash">ANDROID</span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-line bg-carbon"
            />
            <span className="type-mono text-[9px] text-signal-hi">9:19</span>
          </div>

          {/* Screen viewport */}
          <div className="relative aspect-[9/19] w-full overflow-hidden border border-line bg-carbon">
            {screenshot ? (
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                sizes="272px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
                  <span className="type-mono text-[9px] text-ash">
                    SCREEN SLOT
                  </span>
                </div>
                <div className="my-auto border border-dashed border-line p-4 text-center">
                  <p className="type-mono text-[10px] text-signal-hi">
                    PENDING SCREENSHOT
                  </p>
                  <p className="mt-2 font-display text-2xl leading-none font-extrabold text-bone uppercase">
                    {title}
                  </p>
                  <p className="mt-3 break-all font-mono text-[8px] tracking-[0.08em] text-ash uppercase">
                    public/projects/{slug}/
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-3">
                  <span className="type-mono text-[9px] text-ash">
                    NO MOCK UI
                  </span>
                  <span className="type-mono text-[9px] text-ash">VERIFIED</span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom gesture indicator */}
          <div className="mt-2.5 flex justify-center">
            <span
              aria-hidden="true"
              className="h-[3px] w-16 bg-bone/30"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative border border-line bg-carbon ${className}`}
      data-cursor="case"
      data-cursor-label="VIEW CASE"
    >
      {/* Registration corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px z-10 h-3 w-3 border-t-2 border-l-2 border-signal"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px z-10 h-3 w-3 border-t-2 border-r-2 border-signal"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px z-10 h-3 w-3 border-b-2 border-l-2 border-signal"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px z-10 h-3 w-3 border-r-2 border-b-2 border-signal"
      />

      {/* Minimal square browser chrome */}
      <div className="flex items-center justify-between border-b border-line bg-ink px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
          <span className="type-mono text-[10px] text-ash">
            {urlLabel ? urlLabel.replace(/^https?:\/\//, "") : `${slug}.project`}
          </span>
        </div>
        <span className="type-mono text-[10px] text-ash">
          {screenshot ? "VERIFIED CAPTURE" : "SCREENSHOT PENDING"}
        </span>
      </div>

      {/* 16:10 Media Surface */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
        {screenshot ? (
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
            {/* Subtle architectural crosshair grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #efeddf 1px, transparent 1px), linear-gradient(to bottom, #efeddf 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <div className="relative flex items-center justify-between">
              <span className="type-mono text-[10px] text-signal-hi">
                MEDIA SLOT // 16:10
              </span>
              <span className="type-mono text-[10px] text-ash">+</span>
            </div>

            <div className="relative my-auto border border-dashed border-line bg-ink/85 p-5 sm:p-6">
              <p className="type-mono text-[10px] text-signal-hi">
                ■ PENDING: ACTUAL PROJECT SCREENSHOT
              </p>
              <p className="mt-2 font-display text-3xl leading-[0.9] font-extrabold text-bone uppercase sm:text-4xl">
                {title}
              </p>
              <p className="type-mono mt-3 text-[10px] text-ash">
                DROP VERIFIED ASSETS INTO PUBLIC/PROJECTS/{slug.toUpperCase()}/
              </p>
            </div>

            <div className="relative flex items-center justify-between">
              <span className="type-mono text-[10px] text-ash">
                ZERO FABRICATED MOCKUPS
              </span>
              <span className="type-mono text-[10px] text-ash">
                {slug.toUpperCase()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
