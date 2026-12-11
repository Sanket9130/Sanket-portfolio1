"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { PROFILE, SECTIONS } from "@/content/profile";
import { Magnetic } from "@/components/ui/Magnetic";
import { MobileMenu } from "./MobileMenu";

const DOCK_ITEMS = SECTIONS.filter((s) => Boolean(s.navLabel));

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

function subscribeClock(callback: () => void) {
  const id = setInterval(callback, 30_000);
  return () => clearInterval(id);
}

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeId, setActiveId] = useState("intro");
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const istTime = useSyncExternalStore(subscribeClock, formatIST, () => "");
  const lastY = useRef(0);

  // Hide dock on scroll down, restore on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY.current + 8) {
        setHidden(true);
      } else if (y < lastY.current - 8) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section via IntersectionObserver on home page
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75] }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const activeSection = pathname.startsWith("/work/")
    ? { id: "projects", index: "04", label: "CASE STUDY" }
    : (SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0]);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="editorial-container flex items-center justify-between py-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:py-5">
          {/* Top-left: mono session & active section index */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="hidden items-center gap-2.5 lg:flex"
            data-cursor="link"
            data-cursor-label="HOME"
          >
            <span className="h-1.5 w-1.5 bg-signal" />
            <span className="type-mono text-bone">
              {PROFILE.fullName}
            </span>
            <span className="type-mono text-ash">
              — [{activeSection.index}] {activeSection.label}
            </span>
          </Link>

          {/* Center desktop pill dock (reference signature) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-line bg-ink/90 px-2 py-1.5 lg:flex"
          >
            <Magnetic strength={0.2}>
              <Link
                href="/"
                aria-label="Sanket Shelke — Top"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="mr-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-signal font-display text-sm font-black text-bone transition-transform hover:scale-105"
              >
                {PROFILE.monogram}
              </Link>
            </Magnetic>

            {DOCK_ITEMS.map((item) => {
              const isActive =
                pathname === "/" && activeId === item.id;
              return (
                <Magnetic key={item.id} strength={0.18}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={`relative px-3 py-1 font-sans text-[13px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? "text-bone"
                        : "text-ash hover:text-bone"
                    }`}
                  >
                    {item.navLabel}
                    {isActive && (
                      <motion.span
                        layoutId="dock-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute right-3 bottom-0 left-3 h-[2px] bg-signal"
                      />
                    )}
                  </a>
                </Magnetic>
              );
            })}
          </nav>

          {/* Top-right: live IST clock (desktop) */}
          <div className="hidden items-center justify-end gap-2 lg:flex">
            <span className="type-mono text-ash">IST</span>
            <span className="type-mono tabular-nums text-bone">
              {istTime || "--:--"}
            </span>
          </div>

          {/* Mobile compact bar: ●S + MENU */}
          <div className="flex w-full items-center justify-between lg:hidden">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-full border border-line bg-ink/95 py-1 pr-3.5 pl-1.5"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-signal font-display text-xs font-black text-bone">
                {PROFILE.monogram}
              </span>
              <span className="type-mono text-[11px] text-bone">
                [{activeSection.index}] {activeSection.label}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="type-mono rounded-full border border-line bg-ink/95 px-4 py-2 text-[11px] text-bone transition-colors hover:border-signal hover:text-signal-hi"
            >
              MENU
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        activeId={activeId}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
