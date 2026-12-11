import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/content/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SpecTable } from "@/components/ui/SpecTable";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectStageBackdrop } from "@/components/projects/ProjectStageBackdrop";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const statusBadgeClass =
    project.status === "Live"
      ? "bg-signal text-bone"
      : project.status === "Demo"
        ? "border border-bone/40 bg-carbon text-bone"
        : "border border-signal/50 bg-oxblood/60 text-signal-hi";

  return (
    <article data-surface="ink" className="min-h-[100svh] bg-ink pb-24">
      {/* 1. CINEMATIC PROJECT HERO */}
      <header className="relative overflow-hidden border-b border-line pt-28 pb-16 lg:pt-36 lg:pb-20">
        <ProjectStageBackdrop identity={project.identity} />

        {/* Oversized outline numeral in hero corner */}
        <span
          aria-hidden="true"
          className="type-display-num type-outline-red pointer-events-none absolute top-16 right-8 hidden select-none opacity-25 lg:block"
        >
          {project.index}
        </span>

        <div className="editorial-container relative z-10">
          {/* Back bar + 10. Status */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <Link
              href="/#projects"
              data-cursor="link"
              data-cursor-label="INDEX"
              className="type-mono text-ash transition-colors hover:text-signal-hi"
            >
              ← BACK TO PROJECT EXHIBITION
            </Link>
            <div className="flex items-center gap-3">
              <span
                className={`type-mono inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] ${statusBadgeClass}`}
              >
                {project.status === "Live" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-bone" />
                )}
                STATUS // {project.status.toUpperCase()}
              </span>
              <span className="type-mono text-signal-hi">
                CASE {project.index} OF 0{PROJECTS.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionLabel index={project.index} label={project.category} />
              <h1 className="type-display-xl mt-5 text-bone">
                {project.title}
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[0.14em] w-[0.14em] bg-signal align-baseline"
                />
              </h1>
              <p className="type-body-l mt-6 max-w-[58ch] text-bone/85">
                {project.summary}
              </p>
            </div>

            {/* 11. Live Demo / GitHub Links */}
            <div className="flex flex-wrap items-center gap-5 lg:col-span-4 lg:justify-end">
              {project.liveUrl && (
                <LinkArrow
                  href={project.liveUrl}
                  external
                  cursorLabel="LIVE SITE ↗"
                >
                  VISIT LIVE WEBSITE
                </LinkArrow>
              )}
              {project.repoUrl && (
                <LinkArrow
                  href={project.repoUrl}
                  external
                  cursorLabel="GITHUB ↗"
                >
                  GITHUB REPOSITORY
                </LinkArrow>
              )}
            </div>
          </div>

          <div className="mt-10">
            <ProjectArt
              identity={project.identity}
              liveUrl={project.liveUrl}
            />
          </div>
        </div>
      </header>

      <div className="editorial-container">
        {/* 5 & 6. ACTUAL SCREENSHOTS & INTERACTIVE GALLERY */}
        <section className="mt-14" aria-label="Project screenshot gallery">
          <div className="mb-5 flex items-center justify-between">
            <p className="type-mono text-signal-hi">
              VISUAL GALLERY // ACTUAL CAPTURES
            </p>
            <span className="type-mono text-[10px] text-ash">
              {project.screenshots.length > 0
                ? `${project.screenshots.length} VERIFIED CAPTURE(S)`
                : "CAPTURES PENDING"}
            </span>
          </div>
          <ProjectGallery project={project} />
        </section>

        {/* 2. PROJECT PURPOSE + 3. PROBLEM & SOLUTION */}
        <section className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-mono text-signal-hi">01 · PROJECT PURPOSE</p>
            <p className="type-body-l mt-3 text-bone/90">{project.purpose}</p>
          </div>
          <div className="border-t border-line pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="type-mono text-ash">02 · THE PROBLEM</p>
            <p className="type-body mt-3 text-ash">{project.problem}</p>
          </div>
          <div className="border-t border-line pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="type-mono text-signal-hi">03 · THE SOLUTION</p>
            <p className="type-body mt-3 text-bone/90">{project.solution}</p>
          </div>
        </section>

        {/* 4, 7, 8, 9, 10, 11. MAIN CASE BREAKDOWN */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-12">
          {/* Left Rail: Spec, Tech Stack, Needed Screenshots */}
          <div className="lg:col-span-5">
            <p className="type-mono mb-5 text-signal-hi">
              PROJECT SPECIFICATION
            </p>
            <SpecTable
              rows={[
                { label: "STATUS", value: project.status },
                { label: "PLATFORM", value: project.platform },
                { label: "CATEGORY", value: project.category },
                { label: "MY ROLE", value: project.role },
                {
                  label: "LIVE LINK",
                  value: project.liveUrl ? (
                    <LinkArrow href={project.liveUrl} external>
                      {project.liveUrl.replace(/^https?:\/\//, "")}
                    </LinkArrow>
                  ) : (
                    <PlaceholderSlot label="LIVE DEPLOYMENT URL" />
                  ),
                },
                {
                  label: "GITHUB",
                  value: project.repoUrl ? (
                    <LinkArrow href={project.repoUrl} external>
                      REPOSITORY
                    </LinkArrow>
                  ) : (
                    <PlaceholderSlot label="PUBLIC REPO (IF AVAILABLE)" />
                  ),
                },
              ]}
            />

            {/* 7. Technology Stack */}
            <div className="mt-10 border-t border-line pt-7">
              <p className="type-mono mb-4 text-signal-hi">
                TECHNOLOGY STACK USED
              </p>
              {project.stack.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="type-mono border border-line bg-carbon px-3 py-1 text-[11px] text-bone"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <PlaceholderSlot label="VERIFIED TECH STACK" />
              )}
              {project.stackPendingNote && (
                <p className="type-mono mt-3 text-[10px] text-ash">
                  {project.stackPendingNote}
                </p>
              )}
            </div>

            {project.neededScreenshots &&
              project.neededScreenshots.length > 0 && (
                <div className="mt-10 border border-dashed border-line bg-carbon/50 p-5">
                  <p className="type-mono text-[10px] text-signal-hi">
                    SCREENSHOTS NEEDED FOR FULL GALLERY
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {project.neededScreenshots.map((item) => (
                      <li key={item} className="font-mono text-[11px] text-ash">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>

          {/* Right Column: Functionalities, Contribution, Development Process */}
          <div className="flex flex-col gap-12 lg:col-span-7 lg:pl-6">
            {/* 4. Main Implemented Functionalities */}
            <section>
              <h2 className="type-mono mb-5 text-signal-hi">
                MAIN IMPLEMENTED FUNCTIONALITIES
              </h2>
              <ol className="flex flex-col gap-5">
                {project.features.map((feat, idx) => (
                  <li key={feat.title} className="border-l border-line pl-5">
                    <p className="type-mono text-[10px] text-signal-hi">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-bone uppercase">
                      {feat.title}
                    </h3>
                    <p className="type-body mt-1.5 text-ash">{feat.detail}</p>
                  </li>
                ))}
              </ol>
              {project.pendingVerificationNote && (
                <p className="type-mono mt-6 border border-dashed border-line p-3 text-[10px] text-ash">
                  VERIFICATION NOTE: {project.pendingVerificationNote}
                </p>
              )}
            </section>

            {/* 8. Personal Contribution */}
            <section className="border-t border-line pt-8">
              <h2 className="type-mono mb-3 text-signal-hi">
                MY PERSONAL CONTRIBUTION
              </h2>
              <p className="type-body-l text-bone/90">{project.contribution}</p>
            </section>

            {/* 9. Development Process */}
            <section className="border-t border-line pt-8">
              <h2 className="type-mono mb-5 text-signal-hi">
                DEVELOPMENT PROCESS
              </h2>
              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.developmentProcess.map((step) => (
                  <li
                    key={step.phase}
                    className="border border-line bg-carbon p-5"
                  >
                    <p className="type-mono text-[10px] text-signal-hi">
                      {step.phase}
                    </p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-bone/85">
                      {step.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        {/* 12. RELATED PROJECT NAVIGATION (Previous & Next) */}
        <footer className="mt-24 grid grid-cols-1 gap-6 border-t border-line pt-12 md:grid-cols-2">
          <Link
            href={`/work/${prevProject.slug}`}
            data-cursor="case"
            data-cursor-label="PREV ←"
            className="group border border-line bg-carbon/60 p-6 transition-colors hover:border-signal"
          >
            <p className="type-mono text-[10px] text-ash">
              ← PREVIOUS CASE STUDY ({prevProject.index})
            </p>
            <p className="mt-3 font-display text-3xl leading-none font-black text-bone uppercase transition-colors group-hover:text-signal sm:text-4xl">
              {prevProject.title}
            </p>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            data-cursor="case"
            data-cursor-label="NEXT →"
            className="group border border-line bg-carbon/60 p-6 text-left transition-colors hover:border-signal md:text-right"
          >
            <p className="type-mono text-[10px] text-signal-hi">
              NEXT CASE STUDY ({nextProject.index}) →
            </p>
            <p className="mt-3 font-display text-3xl leading-none font-black text-bone uppercase transition-colors group-hover:text-signal sm:text-4xl">
              {nextProject.title}
            </p>
          </Link>
        </footer>
      </div>
    </article>
  );
}
