"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/content/projects";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { TiltStage } from "@/components/projects/TiltStage";

interface ProjectGalleryProps {
  project: Project;
  compact?: boolean;
}

export function ProjectGallery({
  project,
  compact = false,
}: ProjectGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const shots = project.screenshots;
  const safeIdx = activeIdx < shots.length ? activeIdx : 0;
  const activeShot = shots[safeIdx];
  const isAndroidOnly = project.slug === "hotel-management-pos";

  if (shots.length === 0) {
    return (
      <div className="flex flex-col gap-3.5">
        <TiltStage maxTilt={4}>
          {isAndroidOnly ? (
            <div className="relative flex flex-col items-center justify-center border border-line bg-carbon/75 px-6 py-8 sm:py-10">
              <span className="type-mono absolute top-4 left-4 text-[10px] text-ash">
                ANDROID POS // DEVICE PREVIEW
              </span>
              <MediaFrame
                slug={project.slug}
                title={project.title}
                variant="android"
              />
            </div>
          ) : (
            <MediaFrame
              slug={project.slug}
              title={project.title}
              variant="desktop"
              urlLabel={project.liveUrl}
            />
          )}
        </TiltStage>

        {!compact &&
          project.neededScreenshots &&
          project.neededScreenshots.length > 0 && (
            <div className="border border-dashed border-line bg-ink/85 p-3.5">
              <p className="type-mono text-[10px] text-signal-hi">
                ■ SCREENSHOTS NEEDED TO COMPLETE GALLERY
              </p>
              <ul className="mt-2 flex flex-col gap-1">
                {project.neededScreenshots.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-[10px] leading-relaxed text-ash"
                  >
                    — {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3.5">
      {/* Main active stage with 3D mouse tilt and smooth reveal transition */}
      <TiltStage maxTilt={4.5}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShot.src}
            initial={{ opacity: 0, y: 8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeShot.kind === "mobile" ? (
              <div className="relative flex flex-col items-center justify-center border border-line bg-carbon/75 px-6 py-8">
                <span className="type-mono absolute top-4 left-4 text-[10px] text-signal-hi">
                  MOBILE VIEWPORT CAPTURE
                </span>
                <MediaFrame
                  slug={project.slug}
                  title={project.title}
                  screenshot={activeShot}
                  variant="android"
                />
              </div>
            ) : (
              <MediaFrame
                slug={project.slug}
                title={project.title}
                screenshot={activeShot}
                variant="desktop"
                urlLabel={project.liveUrl ?? project.repoUrl}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </TiltStage>

      {/* Caption & counter bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
        <p className="font-sans text-xs text-bone/85">{activeShot.caption}</p>
        <span className="type-mono text-[10px] text-signal-hi">
          0{safeIdx + 1} / 0{shots.length} · {activeShot.kind.toUpperCase()}
        </span>
      </div>

      {/* Interactive thumbnail strip */}
      {shots.length > 1 && (
        <div
          role="tablist"
          aria-label={`${project.title} screenshots`}
          className="grid grid-cols-3 gap-2.5 sm:grid-cols-4"
        >
          {shots.map((shot, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`group relative overflow-hidden border text-left transition-colors ${
                  isSelected
                    ? "border-signal bg-carbon"
                    : "border-line bg-ink opacity-70 hover:border-bone/50 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-ink">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="180px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between px-2 py-1">
                  <span className="type-mono text-[9px] text-bone">
                    0{idx + 1}
                  </span>
                  <span className="type-mono text-[8px] text-ash">
                    {shot.kind === "mobile" ? "MOB" : "WEB"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
