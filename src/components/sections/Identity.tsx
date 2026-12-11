"use client";

import { useState } from "react";
import { DISCIPLINES } from "@/content/skills";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";

export function Identity() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DISCIPLINES[activeIndex];

  return (
    <section
      id="identity"
      data-surface="ink"
      className="editorial-container hairline-t bg-ink py-24 lg:py-32"
    >
      {/* Top header row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <SectionLabel index="02" label="DEVELOPER IDENTITY" />
          <TwoToneHeadline
            line1="ONE DEVELOPER."
            line2="FOUR DISCIPLINES"
            className="mt-5"
          />
        </div>

        {/* Desktop interactive discipline index selector */}
        <div className="flex items-center gap-2 lg:pb-2">
          <span className="type-mono mr-2 text-ash">
            {current.index} / 04
          </span>
          {DISCIPLINES.map((d, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={d.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`type-mono border px-3 py-1.5 text-[11px] transition-colors ${
                  active
                    ? "border-signal bg-signal text-bone"
                    : "border-line bg-ink text-ash hover:border-bone/50 hover:text-bone"
                }`}
              >
                {d.index}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop: Featured Active Discipline Stage + 4-column Asymmetric Strip */}
      <div className="mt-14 hidden lg:block">
        {/* Active stage with Live Build Session selection-box framing */}
        <div
          className="relative border border-bone/25 bg-carbon p-12"
          data-cursor="drag"
          data-cursor-label="DISCIPLINE"
        >
          {/* Red square selection handles (reference signature) */}
          <span
            aria-hidden="true"
            className="absolute -top-1 -left-1 h-2 w-2 bg-signal"
          />
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 h-2 w-2 bg-signal"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -left-1 h-2 w-2 bg-signal"
          />
          <span
            aria-hidden="true"
            className="absolute -right-1 -bottom-1 h-2 w-2 bg-signal"
          />

          {/* Top-left editor tab */}
          <div className="type-mono absolute -top-6 left-0 inline-flex items-center gap-2 bg-signal px-2.5 py-0.5 text-[10px] text-bone">
            <span>AGENT · {current.cursorTag}</span>
          </div>

          <div className="grid grid-cols-12 items-end gap-8">
            <div className="col-span-4">
              <span
                aria-hidden="true"
                className="type-display-num type-outline-red block select-none"
              >
                {current.index}
              </span>
            </div>

            <div className="col-span-8">
              <p className="type-mono mb-3 text-signal-hi">
                {current.focusLabel}
              </p>
              <TwoToneHeadline
                as="h3"
                size="l"
                line1={current.titleLine1}
                line2={current.titleLine2}
              />
              <p className="type-body-l mt-6 max-w-[54ch] text-ash">
                {current.description}
              </p>
            </div>
          </div>
        </div>

        {/* 4-column selector strip below stage */}
        <div className="mt-6 grid grid-cols-4 border-t border-line">
          {DISCIPLINES.map((d, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={d.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-start border-r border-b border-line p-5 text-left transition-colors first:border-l ${
                  active ? "bg-carbon" : "bg-ink hover:bg-carbon/60"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`type-mono ${
                      active ? "text-signal-hi" : "text-ash"
                    }`}
                  >
                    {d.index}
                  </span>
                  <span
                    className={`type-mono text-[10px] ${
                      active ? "text-bone" : "text-ash/70"
                    }`}
                  >
                    {d.cursorTag}
                  </span>
                </div>
                <span
                  className={`mt-3 font-display text-2xl leading-none font-extrabold uppercase transition-colors ${
                    active
                      ? "text-signal"
                      : "text-bone group-hover:text-signal-hi"
                  }`}
                >
                  {d.titleLine1} {d.titleLine2}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet: Clean stacked editorial list */}
      <div className="mt-10 flex flex-col divide-y divide-line border-t border-b border-line lg:hidden">
        {DISCIPLINES.map((d) => (
          <article key={d.index} className="py-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-5xl leading-none font-black text-signal">
                {d.index}
              </span>
              <span className="type-mono border border-line px-2.5 py-1 text-[10px] text-bone">
                {d.cursorTag}
              </span>
            </div>
            <h3 className="mt-4 font-display text-3xl leading-[0.9] font-extrabold text-bone uppercase">
              {d.titleLine1}{" "}
              <span className="text-signal">{d.titleLine2}.</span>
            </h3>
            <p className="type-body mt-3 text-ash">{d.description}</p>
            <p className="type-mono mt-3 text-[10px] text-signal-hi">
              {d.focusLabel}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
