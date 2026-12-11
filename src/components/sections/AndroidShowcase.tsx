"use client";

import { useState } from "react";
import { ANDROID_PROJECTS } from "@/content/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SpecTable } from "@/components/ui/SpecTable";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";

export function AndroidShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeApp = ANDROID_PROJECTS[selectedIdx] ?? ANDROID_PROJECTS[0];

  if (!activeApp) return null;

  const mobileScreenshot =
    activeApp.screenshots.find((s) => s.kind === "mobile") ??
    activeApp.screenshots[0];

  return (
    <section
      id="android"
      data-surface="ink"
      className="editorial-container hairline-t relative overflow-hidden bg-oxblood py-24 lg:py-32"
    >
      {/* Subtle top-right radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 37, 26, 0.28) 0%, rgba(28, 3, 2, 0) 70%)",
        }}
      />

      {/* Header Row + App Switcher */}
      <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <SectionLabel index="05" label="ANDROID APPLICATIONS" />
          <TwoToneHeadline
            line1="BUILT FOR"
            line2="THE POCKET"
            className="mt-5"
          />
        </div>

        {/* Interactive switcher between the 2 verified Android apps */}
        <div
          role="tablist"
          aria-label="Android applications"
          className="flex flex-wrap gap-2 lg:pb-2"
        >
          {ANDROID_PROJECTS.map((app, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={app.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIdx(idx)}
                className={`type-mono border px-4 py-2.5 text-[11px] transition-colors ${
                  isSelected
                    ? "border-signal bg-signal text-bone"
                    : "border-bone/25 bg-ink/50 text-ash hover:border-bone hover:text-bone"
                }`}
              >
                0{idx + 1} · {app.title.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Stage: Sculpted Android Phone Mockup + Editorial Spec Column */}
      <div className="relative mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left: Sculpted Android Device Stage */}
        <div className="flex flex-col items-center justify-center border border-bone/15 bg-ink/45 px-6 py-12 lg:col-span-5 lg:py-16">
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:[transform:perspective(1200px)_rotateY(8deg)_rotateX(2deg)] lg:hover:[transform:perspective(1200px)_rotateY(0deg)_rotateX(0deg)]">
            <MediaFrame
              slug={activeApp.slug}
              title={activeApp.title}
              screenshot={mobileScreenshot}
              variant="android"
            />
          </div>
          <p className="type-mono mt-6 text-[10px] text-ash">
            ANDROID DEVICE PREVIEW // 0{selectedIdx + 1} OF 0
            {ANDROID_PROJECTS.length}
          </p>
        </div>

        {/* Right: Application Specification & Verified Overview */}
        <div className="lg:col-span-7 lg:pl-6">
          <div className="flex items-center gap-3">
            <span className="type-mono bg-signal px-2.5 py-0.5 text-[10px] text-bone">
              ANDROID APPLICATION
            </span>
            <span className="type-mono text-ash">
              PROJECT {activeApp.index}
            </span>
          </div>

          <h3 className="type-display-l mt-5 text-bone">
            {activeApp.title}
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[0.14em] w-[0.14em] bg-signal align-baseline"
            />
          </h3>

          <p className="type-body-l mt-5 max-w-[54ch] text-bone/80">
            {activeApp.androidSummary ?? activeApp.summary}
          </p>

          {/* Spec Table */}
          <div className="mt-8 border-t border-bone/15 pt-7">
            <SpecTable
              rows={[
                { label: "PLATFORM", value: activeApp.platform },
                {
                  label: "ROLE",
                  value: activeApp.role ?? "Android Application Developer",
                },
                {
                  label: "DISTRIBUTION",
                  value: (
                    <PlaceholderSlot label="PLAY STORE / APK STATUS" />
                  ),
                },
                {
                  label: "VERIFIED MODULES",
                  value:
                    activeApp.features.length > 0 ? (
                      activeApp.features.map((f) => f.title).join(" · ")
                    ) : (
                      <PlaceholderSlot label="VERIFIED APP FEATURES" />
                    ),
                },
              ]}
            />
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <LinkArrow
              href={`/work/${activeApp.slug}`}
              cursorLabel="CASE STUDY"
            >
              OPEN FULL CASE STUDY
            </LinkArrow>
            {activeApp.repoUrl && (
              <LinkArrow
                href={activeApp.repoUrl}
                external
                cursorLabel="GITHUB ↗"
              >
                REPOSITORY
              </LinkArrow>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
