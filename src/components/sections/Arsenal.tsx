"use client";

import { useState } from "react";
import Link from "next/link";
import { SKILL_CATEGORIES } from "@/content/skills";
import { PROJECTS } from "@/content/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";

interface ArsenalProps {
  githubLanguages: string[];
}

export function Arsenal({ githubLanguages }: ArsenalProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === hoveredId) ?? null;

  const marqueeTerms = [
    "NEXT.JS",
    "TYPESCRIPT",
    "ANDROID",
    "POSTGRESQL",
    "SUPABASE",
    "FIREBASE",
    "MYSQL",
    "PYTHON",
    "AWS",
    "DOCKER",
    "GIT",
    ...githubLanguages
      .map((l) => l.toUpperCase())
      .filter((l) => !["TYPESCRIPT", "PYTHON"].includes(l)),
  ];

  return (
    <section
      id="arsenal"
      data-surface="ink"
      className="hairline-t overflow-hidden bg-ink py-24 lg:py-32"
    >
      {/* Top Header */}
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="06" label="TECHNICAL ARSENAL" />
            <TwoToneHeadline
              line1="THE"
              line2="ARSENAL"
              className="mt-5"
            />
          </div>
          <p className="type-mono text-ash lg:pb-2">
            HOVER CATEGORY TO CROSS-LINK PROJECTS
          </p>
        </div>
      </div>

      {/* Editorial Outline Marquee Band */}
      <div
        aria-hidden="true"
        className="mt-12 border-y border-line py-5 select-none"
      >
        <div className="flex items-center gap-8 overflow-hidden whitespace-nowrap px-6">
          {[...marqueeTerms, ...marqueeTerms].map((term, idx) => (
            <span
              key={`${term}-${idx}`}
              className="inline-flex items-center gap-8"
            >
              <span className="font-display text-4xl leading-none font-black tracking-tight type-outline sm:text-6xl">
                {term}
              </span>
              <span className="h-2 w-2 shrink-0 bg-signal" />
            </span>
          ))}
        </div>
      </div>

      {/* Rack-Style Spec Sheet + Project Cross-Index */}
      <div className="editorial-container mt-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Rack Spec Rows (Cols 1-8) */}
          <div className="divide-y divide-line border-t border-b border-line lg:col-span-8">
            {SKILL_CATEGORIES.map((cat) => {
              const isHighlighted = hoveredId === cat.id;
              const itemsToShow =
                cat.id === "languages" &&
                cat.items.length === 0 &&
                githubLanguages.length > 0
                  ? githubLanguages
                  : cat.items;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(cat.id)}
                  className={`flex flex-col gap-3 py-6 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${
                    isHighlighted ? "bg-carbon/70 px-3 -mx-3" : ""
                  }`}
                >
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`h-1.5 w-1.5 transition-colors ${
                        isHighlighted ? "bg-signal" : "bg-line"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`type-mono ${
                        isHighlighted ? "text-signal-hi" : "text-bone"
                      }`}
                    >
                      {cat.label}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="dotted-leader hidden h-px flex-1 text-line sm:block"
                  />

                  <div className="sm:text-right">
                    {itemsToShow.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <span className="font-sans text-sm font-medium text-bone">
                          {itemsToShow.join(" · ")}
                        </span>
                        {cat.id === "languages" && cat.items.length === 0 && (
                          <span className="type-mono text-[9px] text-ash">
                            (GITHUB)
                          </span>
                        )}
                      </div>
                    ) : (
                      <PlaceholderSlot label={`VERIFIED ${cat.label}`} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Linked Projects Mini-Index (Cols 9-12) */}
          <aside className="border border-line bg-carbon p-6 lg:col-span-4">
            <p className="type-mono text-[10px] text-signal-hi">
              APPLIED ACROSS PROJECTS
            </p>
            <p className="type-mono mt-1 text-[10px] text-ash">
              {activeCategory
                ? `FILTER // ${activeCategory.label}`
                : "ALL 05 APPROVED PROJECTS"}
            </p>

            <ul className="mt-6 flex flex-col divide-y divide-line border-t border-line">
              {PROJECTS.map((project) => {
                const isLinked =
                  !activeCategory ||
                  activeCategory.relatedProjectSlugs.length === 0 ||
                  activeCategory.relatedProjectSlugs.includes(project.slug);

                return (
                  <li key={project.slug} className="py-3">
                    <Link
                      href={`/work/${project.slug}`}
                      className={`flex items-baseline justify-between gap-3 transition-opacity ${
                        isLinked ? "opacity-100" : "opacity-25"
                      }`}
                    >
                      <span className="flex items-baseline gap-2.5">
                        <span className="type-mono text-[10px] text-signal-hi">
                          {project.index}
                        </span>
                        <span className="font-display text-lg font-bold text-bone uppercase hover:text-signal">
                          {project.title}
                        </span>
                      </span>
                      <span className="type-mono text-[10px] text-ash">↗</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
