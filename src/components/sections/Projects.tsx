"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS, type Project, type ProjectStatus } from "@/content/projects";
import { getGsap } from "@/lib/gsap";
import { useCanUseWebGL, useIsTouch, useReducedMotion } from "@/lib/hooks";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectStageBackdrop } from "@/components/projects/ProjectStageBackdrop";

const ProjectExhibitionCanvas = dynamic(
  () => import("@/components/three/ProjectExhibitionCanvas"),
  { ssr: false }
);

function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles =
    status === "Live"
      ? "bg-signal text-bone"
      : status === "Demo"
        ? "border border-bone/40 bg-carbon text-bone"
        : "border border-signal/50 bg-oxblood/60 text-signal-hi";

  return (
    <span
      className={`type-mono inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] ${styles}`}
    >
      {status === "Live" && (
        <span className="h-1.5 w-1.5 rounded-full bg-bone" aria-hidden="true" />
      )}
      {status.toUpperCase()}
    </span>
  );
}

function ProjectDetailPanel({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const [tab, setTab] = useState<"features" | "architecture">("features");

  return (
    <div>
      {/* Title & Overview */}
      <h3 className="type-display-l text-bone">
        {project.title}
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.14em] w-[0.14em] bg-signal align-baseline"
        />
      </h3>

      <p className="type-body mt-3.5 text-bone/90">{project.summary}</p>

      {/* Problem & Purpose */}
      <div className="mt-5 border-l-2 border-signal pl-4">
        <p className="type-mono text-[10px] text-signal-hi">
          PROBLEM &amp; PURPOSE
        </p>
        <p className="mt-1 font-sans text-xs leading-relaxed text-ash sm:text-sm">
          {project.problemAndPurpose}
        </p>
      </div>

      {/* Original per-project visual identity strip */}
      <div className="mt-5">
        <ProjectArt identity={project.identity} liveUrl={project.liveUrl} />
      </div>

      {/* Interactive Tabs: Functionalities vs Stack & Contribution */}
      <div className="mt-5">
        <div
          role="tablist"
          aria-label={`${project.title} details`}
          className="flex border-b border-line"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "features"}
            onClick={() => setTab("features")}
            className={`type-mono border-b-2 px-3 py-2 text-[10px] transition-colors ${
              tab === "features"
                ? "border-signal text-bone"
                : "border-transparent text-ash hover:text-bone"
            }`}
          >
            FUNCTIONALITIES ({project.features.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "architecture"}
            onClick={() => setTab("architecture")}
            className={`type-mono border-b-2 px-3 py-2 text-[10px] transition-colors ${
              tab === "architecture"
                ? "border-signal text-bone"
                : "border-transparent text-ash hover:text-bone"
            }`}
          >
            STACK &amp; CONTRIBUTION
          </button>
        </div>

        {tab === "features" ? (
          <div className="mt-3.5 flex flex-col gap-2">
            {(compact ? project.features.slice(0, 2) : project.features).map(
              (feat) => (
                <div key={feat.title} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-signal"
                  />
                  <div>
                    <p className="font-sans text-sm font-medium text-bone">
                      {feat.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 font-sans text-xs leading-relaxed text-ash">
                      {feat.detail}
                    </p>
                  </div>
                </div>
              )
            )}
            {compact && project.features.length > 2 && (
              <p className="type-mono text-[9px] text-signal-hi">
                + {project.features.length - 2} MORE IN FULL CASE STUDY
              </p>
            )}
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-4">
            <div>
              <p className="type-mono mb-1.5 text-[10px] text-signal-hi">
                MY CONTRIBUTION ({project.role})
              </p>
              <p className="font-sans text-xs leading-relaxed text-bone/85 sm:text-sm">
                {project.contribution}
              </p>
            </div>
            <div>
              <p className="type-mono mb-2 text-[10px] text-ash">
                VERIFIED TECH STACK
              </p>
              {project.stack.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="type-mono border border-line bg-carbon px-2 py-0.5 text-[10px] text-bone"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <PlaceholderSlot label="VERIFIED TECH STACK" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Links */}
      <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-line pt-5">
        <LinkArrow href={`/work/${project.slug}`} cursorLabel="CASE STUDY">
          FULL CASE STUDY
        </LinkArrow>
        {project.liveUrl && (
          <LinkArrow
            href={project.liveUrl}
            external
            cursorLabel="LIVE SITE ↗"
          >
            VISIT LIVE SITE
          </LinkArrow>
        )}
        {project.repoUrl && (
          <LinkArrow href={project.repoUrl} external cursorLabel="GITHUB ↗">
            GITHUB REPO
          </LinkArrow>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const reduced = useReducedMotion();
  const isTouch = useIsTouch();
  const canWebGL = useCanUseWebGL();

  // Desktop pinned exhibition state
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<{ scroll: (pos: number) => void; start: number; end: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  // Cursor-following preview on the top editorial index (desktop only)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });

  // Pause 3D WebGL exhibition when outside the viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: "160px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // GSAP ScrollTrigger pinned exhibition sequence on desktop (lg+)
  useEffect(() => {
    if (reduced) return;
    const el = stageRef.current;
    if (!el) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=340%",
        pin: true,
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(
            PROJECTS.length - 1,
            Math.floor(self.progress * PROJECTS.length)
          );
          setActiveIndex(idx);
        },
      });
      triggerRef.current = {
        start: st.start,
        end: st.end,
        scroll: (pos: number) => window.scrollTo({ top: pos, behavior: "smooth" }),
      };
      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });

    return () => mm.revert();
  }, [reduced]);

  const jumpToProject = (idx: number) => {
    setActiveIndex(idx);
    if (window.innerWidth >= 1024 && triggerRef.current && !reduced) {
      const { start, end } = triggerRef.current;
      const targetY =
        start + ((idx + 0.15) / PROJECTS.length) * (end - start);
      window.scrollTo({ top: targetY, behavior: "auto" });
      return;
    }
    const mobileEl = document.getElementById(`project-${PROJECTS[idx].slug}`);
    if (mobileEl) {
      mobileEl.scrollIntoView({ behavior: "smooth" });
    } else {
      stageRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const hoveredProject = hoveredIdx !== null ? PROJECTS[hoveredIdx] : null;

  return (
    <section id="projects" data-surface="ink" className="relative bg-ink">
      {/* Top Editorial Index Header */}
      <div className="editorial-container pt-24 pb-16 lg:pt-32 lg:pb-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="04" label="DIGITAL EXHIBITION // SELECTED WORK" />
            <TwoToneHeadline
              line1="WORK THAT'S"
              line2="BUILT TO SHIP"
              className="mt-5"
            />
          </div>

          <div className="flex items-end gap-8 lg:pb-2">
            <div>
              <p className="font-display text-5xl leading-none font-black text-signal">
                05.
              </p>
              <p className="type-mono mt-1 text-[10px] text-ash">
                EXHIBITED PROJECTS
              </p>
            </div>
            <div>
              <p className="font-display text-5xl leading-none font-black text-bone">
                02.
              </p>
              <p className="type-mono mt-1 text-[10px] text-ash">
                ANDROID APPS
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Interactive Index with Cursor-Following Preview on Desktop */}
        <div
          className="relative mt-14 border-t border-line"
          onPointerMove={(e) => {
            if (!isTouch) setPreviewPos({ x: e.clientX, y: e.clientY });
          }}
          onPointerLeave={() => setHoveredIdx(null)}
        >
          {PROJECTS.map((project, idx) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => jumpToProject(idx)}
              onPointerEnter={() => !isTouch && setHoveredIdx(idx)}
              data-cursor="link"
              data-cursor-label={`OPEN ${project.index}`}
              className="group grid w-full grid-cols-12 items-baseline gap-4 border-b border-line py-5 text-left transition-colors hover:bg-carbon/70"
            >
              <span className="type-mono col-span-2 text-signal-hi sm:col-span-1">
                {project.index}
              </span>
              <span className="col-span-7 font-display text-2xl leading-none font-extrabold text-bone uppercase transition-colors group-hover:text-signal sm:col-span-5 sm:text-4xl">
                {project.title}
              </span>
              <span className="type-mono hidden text-ash sm:col-span-3 sm:block">
                {project.platform}
              </span>
              <span className="type-mono col-span-3 flex items-center justify-end gap-3 text-ash transition-colors group-hover:text-bone">
                <span className="hidden md:inline">
                  {project.status.toUpperCase()}
                </span>
                <span aria-hidden="true">↗</span>
              </span>
            </button>
          ))}
        </div>

        {/* Floating Cursor-Following Project Preview (Desktop Only) */}
        {!isTouch && !reduced && hoveredProject && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[75] hidden w-[290px] border border-signal/70 bg-ink p-2 shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:block"
            style={{
              transform: `translate3d(${previewPos.x + 24}px, ${previewPos.y - 90}px, 0)`,
              transition: "transform 110ms cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {hoveredProject.screenshots[0] ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon">
                <Image
                  src={hoveredProject.screenshots[0].src}
                  alt={hoveredProject.screenshots[0].alt}
                  fill
                  sizes="290px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] flex-col justify-between bg-carbon p-4">
                <span className="type-mono text-[9px] text-signal-hi">
                  {hoveredProject.index} {"//"} {hoveredProject.platform}
                </span>
                <p className="font-display text-2xl leading-none font-black text-bone uppercase">
                  {hoveredProject.title}
                </p>
                <span className="type-mono text-[9px] text-ash">
                  SCREENSHOT PENDING
                </span>
              </div>
            )}
            <div className="mt-2 flex items-center justify-between px-1">
              <span className="type-mono text-[9px] text-bone">
                {hoveredProject.index} · {hoveredProject.status.toUpperCase()}
              </span>
              <span className="type-mono text-[9px] text-signal-hi">
                JUMP ↓
              </span>
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP (lg+): Pinned 3D Digital Exhibition Stage */}
      <div
        ref={stageRef}
        className="hairline-t relative hidden h-[100svh] flex-col justify-between overflow-hidden bg-ink lg:flex"
      >
        {/* Project-specific technical grid & SVG visual motif */}
        <ProjectStageBackdrop identity={activeProject.identity} />

        {/* Single shared lightweight Three.js 3D Exhibition Canvas (paused off-screen) */}
        {canWebGL && inView && (
          <ProjectExhibitionCanvas
            activeIndex={activeIndex}
            paused={!inView}
          />
        )}

        {/* Oversized Animated Background Project Numeral */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-10 z-0 select-none opacity-25"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeProject.index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="type-display-num type-outline-red block"
            >
              {activeProject.index}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Exhibition Top Bar: Step Switcher + Scroll Progress */}
        <div className="editorial-container relative z-20 pt-16 pb-3">
          <div className="flex items-center justify-between border-b border-line/80 pb-4">
            <div className="flex items-center gap-4">
              <span className="font-display text-3xl leading-none font-black text-signal">
                {activeProject.index}
              </span>
              <span className="type-mono text-bone">
                {activeProject.category}
              </span>
              <StatusBadge status={activeProject.status} />
            </div>

            {/* Interactive Step Progress Rail */}
            <div className="flex items-center gap-2">
              {PROJECTS.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => jumpToProject(idx)}
                    aria-label={`Show project ${p.index}: ${p.title}`}
                    className={`type-mono border px-2.5 py-1 text-[10px] transition-colors ${
                      isActive
                        ? "border-signal bg-signal text-bone"
                        : "border-line bg-ink/80 text-ash hover:border-bone hover:text-bone"
                    }`}
                  >
                    {p.index}
                  </button>
                );
              })}
              <span className="type-mono ml-2 text-[10px] text-ash">
                {canWebGL ? "3D STAGE" : "2D STAGE"}
              </span>
            </div>
          </div>

          {/* Scroll-linked exhibition progress bar */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-line/60"
          >
            <div
              className="h-full origin-left bg-signal transition-transform duration-150"
              style={{
                transform: `scaleX(${Math.max(
                  (activeIndex + 1) / PROJECTS.length,
                  progress
                )})`,
              }}
            />
          </div>
        </div>

        {/* Exhibition Center Stage: 12-Col Split with Smooth Project Transitions */}
        <div className="editorial-container relative z-20 my-auto py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 items-center gap-10"
            >
              <div className="col-span-5 border border-line/70 bg-ink/85 p-5 backdrop-blur-[2px]">
                <ProjectDetailPanel
                  key={activeProject.slug}
                  project={activeProject}
                  compact
                />
              </div>

              <div className="col-span-7">
                <ProjectGallery
                  key={activeProject.slug}
                  project={activeProject}
                  compact
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Exhibition Bottom Hint */}
        <div className="editorial-container relative z-20 flex items-center justify-between pb-5">
          <span className="type-mono text-[10px] text-ash">
            EXHIBITION // SCROLL OR SELECT 01–05 TO EXPLORE
          </span>
          <span className="type-mono text-[10px] text-signal-hi">
            {activeProject.index} OF 0{PROJECTS.length}
          </span>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): Natural Vertical Scrolling Exhibition */}
      <div className="lg:hidden">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            id={`project-${project.slug}`}
            className="hairline-t relative overflow-hidden bg-ink py-16"
          >
            <ProjectStageBackdrop identity={project.identity} />
            <div className="editorial-container relative z-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl leading-none font-black text-signal">
                    {project.index}
                  </span>
                  <span className="type-mono text-[10px] text-bone">
                    {project.platform}
                  </span>
                </div>
                <StatusBadge status={project.status} />
              </div>

              <div className="mb-8">
                <ProjectGallery project={project} />
              </div>

              <ProjectDetailPanel project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
