import { JOURNEY_MILESTONES } from "@/content/journey";
import { PROFILE } from "@/content/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";

export function Journey() {
  return (
    <section
      id="journey"
      data-surface="ink"
      className="editorial-container hairline-t bg-ink py-24 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <SectionLabel index="08" label="EDUCATION & JOURNEY" />
          <TwoToneHeadline
            line1="THE"
            line2="JOURNEY"
            className="mt-5"
          />
        </div>
        <p className="type-mono text-ash lg:pb-2">
          {PROFILE.education.university.toUpperCase()} ·{" "}
          {PROFILE.contact.location?.toUpperCase()}
        </p>
      </div>

      {/* Vertical Red Spine Timeline */}
      <div className="relative mt-16 border-l border-signal/55 pl-7 sm:pl-12">
        <ol className="flex flex-col gap-14">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <li key={item.id} className="relative">
              {/* Spine node marker */}
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[33px] h-3 w-3 bg-signal sm:-left-[53px]"
              />

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-baseline">
                {/* Outline numeral / Year slot */}
                <div className="lg:col-span-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl leading-none font-black type-outline-red sm:text-7xl"
                  >
                    0{idx + 1}
                  </span>
                  <div className="mt-3">
                    {item.year ? (
                      <span className="type-mono text-signal-hi">
                        {item.year}
                      </span>
                    ) : (
                      <PlaceholderSlot label="GRADUATION YEARS" />
                    )}
                  </div>
                </div>

                {/* Milestone narrative */}
                <div className="lg:col-span-8">
                  <p className="type-mono text-[10px] text-signal-hi">
                    {item.kind} {"//"} {item.institution}
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-[0.92] font-extrabold text-bone uppercase sm:text-5xl">
                    {item.title}
                  </h3>
                  <p className="type-body mt-4 max-w-[56ch] text-ash">
                    {item.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
