"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/content/profile";
import { Magnetic } from "@/components/ui/Magnetic";
import { useReducedMotion } from "@/lib/hooks";

export function Hero() {
  const reduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reduced]);

  const activeRole = PROFILE.roles[roleIdx];

  return (
    <section
      id="intro"
      data-surface="ink"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pt-24 pb-8 lg:pt-28 lg:pb-10"
    >
      {/* Low radial blood glow behind portrait shoulders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 46% 58% at 62% 72%, rgba(90, 10, 7, 0.72) 0%, rgba(28, 3, 2, 0.35) 48%, rgba(10, 10, 10, 0) 78%)",
        }}
      />

      {/* Giant background display word: SHELKE (desktop) / SAN KET (mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[9%] z-10 hidden select-none overflow-hidden lg:flex lg:justify-center"
      >
        <span className="font-display text-[clamp(8rem,23vw,26rem)] leading-[0.78] font-black tracking-[0.01em] whitespace-nowrap text-signal/95 uppercase">
          {PROFILE.lastName}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 z-10 flex flex-col select-none px-5 lg:hidden"
      >
        <span className="font-display text-[28vw] leading-[0.78] font-black tracking-[-0.02em] text-signal/90 uppercase">
          SAN
        </span>
        <span className="font-display text-[28vw] leading-[0.78] font-black tracking-[-0.02em] text-signal/90 uppercase">
          KET
        </span>
      </div>

      {/* Portrait Layer — locked 3:4 aspect ratio, centered right of name, clear of Col 12 meta */}
      <div
        className="pointer-events-auto relative z-20 mx-auto mt-6 w-[60%] max-w-[245px] sm:w-[46%] sm:max-w-[300px] lg:absolute lg:right-[18%] lg:bottom-0 lg:mx-0 lg:mt-0 lg:w-[34vw] lg:max-w-[500px]"
        data-cursor="portrait"
      >
        <div
          className="relative aspect-[3/4] w-full overflow-hidden"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 64% 76% at 50% 54%, #000 46%, rgba(0,0,0,0.55) 68%, transparent 92%)",
            maskImage:
              "radial-gradient(ellipse 64% 76% at 50% 54%, #000 46%, rgba(0,0,0,0.55) 68%, transparent 92%)",
          }}
        >
          <Image
            src={PROFILE.portraits.hero.src}
            alt={PROFILE.portraits.hero.alt}
            fill
            priority
            sizes="(max-width: 1024px) 60vw, 34vw"
            className="object-cover object-top contrast-[1.06]"
          />
          {/* Bottom ink vignette so torso settles cleanly into the floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/60 to-transparent"
          />
        </div>
      </div>

      {/* Foreground Editorial UI Layer */}
      <div className="editorial-container relative z-30 mt-6 lg:mt-0">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          {/* Left Identity Stack (Cols 1-5) */}
          <div className="lg:col-span-5">
            {/* Live Build Session discipline tag */}
            <div className="mb-4 inline-flex items-center gap-2 border border-line bg-ink/85 px-2.5 py-1">
              <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
              <span className="type-mono text-[10px] text-bone">
                SESSION // {PROFILE.fullName.toUpperCase()}
              </span>
            </div>

            <p className="type-mono mb-2 text-bone/80">{"// hello, i'm"}</p>

            <h1 className="font-display text-[clamp(3.75rem,7.8vw,7.5rem)] leading-[0.82] font-black tracking-[-0.02em] text-bone uppercase">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block">
                {PROFILE.lastName}
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[0.14em] w-[0.14em] bg-signal align-baseline"
                />
              </span>
            </h1>

            {/* Cycling role line in signal red */}
            <div className="mt-4 flex items-center gap-2">
              <p
                className="font-display text-[clamp(1.35rem,2.4vw,2.15rem)] leading-none font-extrabold tracking-[0.01em] text-signal uppercase"
                aria-live="polite"
              >
                {activeRole}
              </p>
              <span
                aria-hidden="true"
                className="inline-block h-5 w-[3px] bg-signal-hi"
              />
            </div>

            <p className="type-body mt-4 max-w-[44ch] text-ash">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTA + Secondary link */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Magnetic strength={0.22}>
                <a
                  href="#projects"
                  data-cursor="link"
                  data-cursor-label="WORK ↓"
                  className="type-mono inline-flex items-center gap-3 bg-signal px-6 py-3.5 font-medium text-bone transition-colors duration-200 hover:bg-bone hover:text-ink"
                >
                  <span>VIEW WORK</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>

              <a
                href="#about"
                data-cursor="link"
                data-cursor-label="ABOUT"
                className="type-mono border-b border-line pb-1 text-ash transition-colors hover:border-signal hover:text-bone"
              >
                ABOUT ME ↓
              </a>
            </div>
          </div>

          {/* Middle spacer (portrait occupies cols 6-11 behind/inline) */}
          <div className="hidden lg:col-span-5 lg:block" />

          {/* Right Vertical Meta Strip (Col 12) */}
          <div className="hairline-t flex flex-wrap items-center justify-between gap-4 pt-4 lg:col-span-2 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
            <div>
              <p className="type-mono text-[10px] text-ash">EDUCATION</p>
              <p className="type-mono mt-0.5 text-bone">BCA · MCA</p>
              <p className="type-mono text-[10px] text-signal-hi">
                {PROFILE.education.university}
              </p>
            </div>
            <div className="lg:mt-6">
              <p className="type-mono text-[10px] text-ash">INDEX</p>
              <p className="type-mono mt-0.5 text-bone">01 / 09</p>
            </div>
            <div className="hidden lg:mt-6 lg:block">
              <span className="type-mono text-[10px] text-ash">SCROLL ↓</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
