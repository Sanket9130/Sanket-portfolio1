"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE, SECTIONS } from "@/content/profile";

interface MobileMenuProps {
  open: boolean;
  activeId: string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function MobileMenu({
  open,
  activeId,
  onClose,
  onNavigate,
}: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-ink px-6 py-6 text-bone"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-signal font-display text-sm font-black text-bone">
                {PROFILE.monogram}
              </span>
              <span className="type-mono text-ash">
                {PROFILE.fullName} — INDEX
              </span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="type-mono border border-line px-3 py-1.5 text-bone transition-colors hover:border-signal hover:text-signal-hi"
            >
              CLOSE ×
            </button>
          </div>

          {/* Giant index list 01-09 */}
          <nav aria-label="Mobile sections" className="my-auto py-4">
            <ul className="flex flex-col divide-y divide-line/60">
              {SECTIONS.map((s, idx) => {
                const isActive = activeId === s.id;
                return (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.035,
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <a
                      href={`/#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(s.id);
                      }}
                      className="group flex items-baseline justify-between py-2.5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="type-mono text-signal-hi">
                          {s.index}
                        </span>
                        <span
                          className={`font-display text-4xl font-black tracking-tight uppercase transition-colors sm:text-5xl ${
                            isActive
                              ? "text-signal"
                              : "text-bone group-hover:text-signal"
                          }`}
                        >
                          {s.label}
                        </span>
                      </span>
                      <span className="type-mono text-ash group-hover:text-bone">
                        ↗
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Footer meta */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <div className="flex items-center gap-5">
              <a
                href={PROFILE.github.url}
                target="_blank"
                rel="noreferrer"
                className="type-mono text-ash hover:text-signal-hi"
              >
                GITHUB ↗
              </a>
              {PROFILE.contact.linkedin && (
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="type-mono text-ash hover:text-signal-hi"
                >
                  LINKEDIN ↗
                </a>
              )}
            </div>
            <span className="type-mono text-ash">01—09</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
