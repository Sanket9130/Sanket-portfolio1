"use client";

import dynamic from "next/dynamic";
import type { GitHubData } from "@/lib/github";
import { useCanUseWebGL } from "@/lib/hooks";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";

const ActivitySkyline = dynamic(
  () => import("@/components/three/ActivitySkyline"),
  { ssr: false }
);

function SvgSkylineFallback({ bars }: { bars: number[] }) {
  if (bars.length === 0) return null;
  return (
    <div className="flex h-[170px] items-end gap-2 pt-4">
      {bars.map((level, idx) => (
        <div
          key={idx}
          className="flex-1 bg-signal transition-all"
          style={{
            height: `${Math.round(level * 100)}%`,
            opacity: 0.35 + level * 0.65,
          }}
        />
      ))}
    </div>
  );
}

export function GitHubActivity({ data }: { data: GitHubData }) {
  const canWebGL = useCanUseWebGL();

  return (
    <section
      id="github"
      data-surface="ink"
      className="editorial-container hairline-t bg-ink py-24 lg:py-32"
    >
      {/* Header + Real Public Repo Count */}
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <SectionLabel index="07" label="GITHUB ACTIVITY" />
          <TwoToneHeadline
            line1="COMMITTED"
            line2="IN PUBLIC"
            className="mt-5"
          />
        </div>

        <div className="flex flex-wrap items-end gap-8 lg:pb-2">
          {data.available && (
            <div>
              <p className="font-display text-6xl leading-none font-black text-signal">
                {String(data.publicRepos).padStart(2, "0")}.
              </p>
              <p className="type-mono mt-1 text-[10px] text-ash">
                PUBLIC REPOSITORIES
              </p>
            </div>
          )}

          <LinkArrow
            href={data.profileUrl}
            external
            cursorLabel="GITHUB ↗"
          >
            GITHUB.COM/{data.username.toUpperCase()}
          </LinkArrow>
        </div>
      </div>

      {!data.available ? (
        <div className="mt-12 border border-line bg-carbon p-8">
          <PlaceholderSlot label="LIVE GITHUB API DATA CURRENTLY UNAVAILABLE" />
          <p className="type-body mt-4 max-w-[54ch] text-ash">
            Live public activity for{" "}
            <span className="text-bone">@{data.username}</span> could not be
            loaded at build/request time. No placeholder statistics are shown.
          </p>
          <div className="mt-6">
            <LinkArrow href={data.profileUrl} external>
              OPEN GITHUB PROFILE DIRECTLY
            </LinkArrow>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Terminal Log (Real Commits or Recent Public Repos) */}
          <div className="border border-line bg-carbon p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="type-mono text-[10px] text-signal-hi">
                $ git log --author={data.username}
              </span>
              <span className="type-mono text-[10px] text-ash">
                LIVE GITHUB API
              </span>
            </div>

            {data.recentCommits.length > 0 ? (
              <ul className="mt-5 flex flex-col divide-y divide-line/60 font-mono text-xs">
                {data.recentCommits.map((commit, idx) => (
                  <li
                    key={`${commit.repo}-${idx}`}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <span className="mr-2 text-signal-hi">
                        [{commit.repo}]
                      </span>
                      <span className="text-bone">{commit.message}</span>
                    </div>
                    <span className="shrink-0 text-[10px] text-ash">
                      {commit.date}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-5 flex flex-col divide-y divide-line/60">
                {data.recentRepos.map((repo) => (
                  <li
                    key={repo.name}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs font-medium text-bone transition-colors hover:text-signal-hi"
                      >
                        {repo.name} ↗
                      </a>
                      {repo.description && (
                        <p className="mt-1 truncate font-sans text-xs text-ash">
                          {repo.description}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      {repo.language && (
                        <span className="type-mono text-[10px] text-signal-hi">
                          {repo.language}
                        </span>
                      )}
                      <span className="type-mono text-[10px] text-ash">
                        {repo.updatedAt}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right: 3D Activity Skyline (WebGL with SVG Fallback) + Languages */}
          <div className="flex flex-col justify-between border border-line bg-carbon p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="type-mono text-[10px] text-bone">
                  REPOSITORY ACTIVITY SKYLINE
                </span>
                <span className="type-mono text-[10px] text-ash">
                  {canWebGL ? "WEBGL · 3D" : "SVG · 2D"}
                </span>
              </div>

              <div className="mt-3">
                {canWebGL ? (
                  <ActivitySkyline bars={data.activityBars} />
                ) : (
                  <SvgSkylineFallback bars={data.activityBars} />
                )}
              </div>
            </div>

            {data.topLanguages.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <p className="type-mono mb-3 text-[10px] text-ash">
                  OBSERVED REPOSITORY LANGUAGES
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.topLanguages.map((lang) => (
                    <span
                      key={lang.name}
                      className="type-mono border border-line bg-ink px-2.5 py-1 text-[10px] text-bone"
                    >
                      {lang.name}{" "}
                      <span className="text-signal-hi">· {lang.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
