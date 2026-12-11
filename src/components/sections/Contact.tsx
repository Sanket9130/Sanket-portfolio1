"use client";

import { useState, useSyncExternalStore } from "react";
import { PROFILE } from "@/content/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneHeadline } from "@/components/ui/TwoToneHeadline";
import { Magnetic } from "@/components/ui/Magnetic";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { PlaceholderSlot } from "@/components/ui/PlaceholderSlot";

function formatIST(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

function subscribeClock(cb: () => void) {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const ist = useSyncExternalStore(subscribeClock, formatIST, () => "");

  const handleCopyEmail = async () => {
    if (!PROFILE.contact.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <section
      id="contact"
      data-surface="ink"
      className="editorial-container hairline-t bg-ink pt-24 pb-12 lg:pt-32"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionLabel index="09" label="CONTACT" />
        {/* Live Build Session narrative closure: 4 discipline tags converging */}
        <div
          aria-hidden="true"
          className="hidden flex-wrap items-center gap-2 sm:flex"
        >
          {["FULL-STACK", "ANDROID", "WEB", "CREATIVE"].map((tag, i) => (
            <span
              key={tag}
              className={`type-mono px-2 py-0.5 text-[10px] ${
                i === 0
                  ? "bg-signal text-bone"
                  : i === 1
                    ? "bg-bone text-ink"
                    : "border border-line text-ash"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Giant CTA Headline */}
      <div className="mt-8">
        <TwoToneHeadline
          line1="LET'S BUILD"
          line2="SOMETHING REAL"
        />
      </div>

      {/* Primary Contact Action + Social Channels */}
      <div className="mt-12 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:items-start">
        {/* Email Block (Cols 1-7) */}
        <div className="lg:col-span-7">
          <p className="type-mono mb-4 text-[10px] text-signal-hi">
            DIRECT CONTACT
          </p>

          {PROFILE.contact.email ? (
            <div className="flex flex-col items-start gap-4">
              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="link"
                  data-cursor-label={copied ? "COPIED ✓" : "COPY"}
                  className="group flex w-full flex-wrap items-center justify-between gap-4 border border-bone/30 bg-carbon px-4 py-4 text-left transition-colors hover:border-signal hover:bg-signal sm:inline-flex sm:w-auto sm:px-6"
                >
                  <span className="break-all font-display text-2xl font-extrabold tracking-tight text-bone uppercase sm:text-4xl lg:text-5xl">
                    {PROFILE.contact.email}
                  </span>
                  <span className="type-mono shrink-0 text-bone">
                    {copied ? "COPIED ✓" : "COPY"}
                  </span>
                </button>
              </Magnetic>

              <a
                href={`mailto:${PROFILE.contact.email}`}
                data-cursor="link"
                data-cursor-label="MAIL ↗"
                className="type-mono border-b border-line pb-0.5 text-ash transition-colors hover:border-signal hover:text-signal-hi"
              >
                OPEN IN MAIL APP (MAILTO) ↗
              </a>
            </div>
          ) : (
            <div className="relative border border-bone/25 bg-carbon p-6">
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
              <PlaceholderSlot label="CONTACT EMAIL ADDRESS" />
              <p className="type-body mt-3 text-ash">
                Add your preferred email in{" "}
                <code className="font-mono text-xs text-bone">
                  src/content/profile.ts
                </code>{" "}
                to activate the one-click magnetic copy &amp; mailto button.
              </p>
            </div>
          )}

          <p className="type-mono mt-5 text-ash">
            BASED IN {PROFILE.contact.location?.toUpperCase()}
          </p>
        </div>

        {/* Channels (Cols 8-12) */}
        <div className="flex flex-col gap-5 lg:col-span-5 lg:pl-6">
          <p className="type-mono text-[10px] text-signal-hi">CHANNELS</p>

          <div className="flex flex-col gap-4">
            <LinkArrow
              href={PROFILE.github.url}
              external
              cursorLabel="GITHUB ↗"
            >
              GITHUB / {PROFILE.github.username}
            </LinkArrow>

            {PROFILE.contact.linkedin ? (
              <LinkArrow
                href={PROFILE.contact.linkedin}
                external
                cursorLabel="LINKEDIN ↗"
              >
                LINKEDIN / SANKET-SHELKE1513
              </LinkArrow>
            ) : (
              <div>
                <PlaceholderSlot label="LINKEDIN PROFILE URL" />
              </div>
            )}

            {PROFILE.contact.resumeUrl ? (
              <LinkArrow href={PROFILE.contact.resumeUrl} external>
                DOWNLOAD RÉSUMÉ PDF
              </LinkArrow>
            ) : (
              <div>
                <PlaceholderSlot label="RÉSUMÉ PDF LINK (OPTIONAL)" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Colophon Footer */}
      <footer className="mt-20 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-mono text-[10px] text-ash">
          © 2026 {PROFILE.fullName.toUpperCase()} · {PROFILE.contact.location?.toUpperCase()}
        </p>

        <div className="flex items-center gap-6">
          <span className="type-mono text-[10px] text-ash">
            IST {ist || "--:--"}
          </span>
          <a
            href="#intro"
            data-cursor="link"
            data-cursor-label="TOP ↑"
            className="type-mono text-[10px] text-bone transition-colors hover:text-signal-hi"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
