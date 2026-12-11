import Image from "next/image";
import { PROFILE } from "@/content/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { SpecTable } from "@/components/ui/SpecTable";
import { LinkArrow } from "@/components/ui/LinkArrow";

export function About() {
  return (
    <section
      id="about"
      data-surface="bone"
      className="relative overflow-hidden bg-bone py-24 text-ink lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column (Cols 1-6): Editorial Copy + Dotted Spec Table */}
          <div className="lg:col-span-6">
            <SectionLabel index="03" label="ABOUT ME" surface="bone" />

            <TwoToneHeadline
              line1="I BUILD THE WHOLE THING."
              line2="FRONT TO BACK. WEB TO PHONE"
              surface="bone"
              size="l"
              className="mt-6"
            />

            {/* Two-column editorial bio framed with restrained Live Build Session box */}
            <div className="relative mt-10 border border-ink/20 p-6 sm:p-7">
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
              <span className="type-mono absolute -top-5 left-0 bg-ink px-2 py-0.5 text-[10px] text-bone">
                EDITING · about.tsx
              </span>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <p className="type-body text-ink/85">
                  I am {PROFILE.fullName}, pursuing{" "}
                  {PROFILE.education.postgraduate} at{" "}
                  {PROFILE.education.postgraduateUniversity}, building on an
                  undergraduate foundation in {PROFILE.education.undergraduate}.
                </p>
                <p className="type-body text-ink/85">
                  My technical focus spans Web Development, Android Development,
                  Cloud Computing, and DevOps—building practical software
                  solutions from interface design through relational databases
                  and deployment workflows.
                </p>
              </div>
            </div>

            {/* Dotted Spec Table (reference signature) */}
            <div className="mt-10 border-t border-ink/20 pt-8">
              <SpecTable
                surface="bone"
                rows={[
                  { label: "NAME", value: PROFILE.fullName },
                  {
                    label: "EDUCATION",
                    value: "MCA – MIT ADT University · BCA (Undergraduate)",
                  },
                  {
                    label: "INTERESTS",
                    value: "Web · Android · Cloud Computing · DevOps",
                  },
                  {
                    label: "GITHUB",
                    value: (
                      <LinkArrow
                        href={PROFILE.github.url}
                        external
                        surface="bone"
                        cursorLabel="GITHUB ↗"
                      >
                        {PROFILE.github.username}
                      </LinkArrow>
                    ),
                  },
                  {
                    label: "LINKEDIN",
                    value: PROFILE.contact.linkedin ? (
                      <LinkArrow
                        href={PROFILE.contact.linkedin}
                        external
                        surface="bone"
                        cursorLabel="LINKEDIN ↗"
                      >
                        sanket-shelke1513
                      </LinkArrow>
                    ) : null,
                  },
                  {
                    label: "LOCATION",
                    value: PROFILE.contact.location,
                  },
                ]}
              />
            </div>
          </div>

          {/* Right Column (Cols 7-12): Seamless Editorial Portrait + Overlapping Red Quote Slab */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
              {/* Minimal editorial furniture: file label + registration mark */}
              <div className="mb-3 flex items-center justify-between">
                <span className="type-mono text-[10px] text-ash-dark">
                  PORTRAIT-ABOUT.JPG
                </span>
                <span
                  aria-hidden="true"
                  className="type-mono text-xs text-signal-deep"
                >
                  +
                </span>
              </div>

              {/* Locked 3:4 portrait container — no border, blends directly onto #EFEDDF bone */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-bone">
                <Image
                  src={PROFILE.portraits.about.src}
                  alt={PROFILE.portraits.about.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Reference Red Quote Slab — overlaps lower-left corner on desktop */}
              <aside className="relative z-10 mt-6 bg-signal p-6 text-ink sm:p-8 lg:-mt-24 lg:-ml-16 lg:max-w-[360px]">
                {PROFILE.aboutQuote ? (
                  <blockquote className="font-display text-3xl leading-[0.92] font-extrabold uppercase sm:text-4xl">
                    “{PROFILE.aboutQuote}”
                  </blockquote>
                ) : (
                  <div>
                    <p className="type-mono mb-2 text-[10px] text-ink/75">
                      ■ PERSONAL STATEMENT SLOT
                    </p>
                    <p className="font-display text-2xl leading-[0.95] font-extrabold uppercase sm:text-3xl">
                      PENDING: YOUR ONE-LINE ENGINEERING STATEMENT GOES HERE.
                    </p>
                  </div>
                )}
                <p className="type-mono mt-5 text-[11px] font-medium text-ink">
                  — {PROFILE.fullName}
                </p>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
