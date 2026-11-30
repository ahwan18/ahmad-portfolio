"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { name: "Work", id: "work", href: "#work" },
  { name: "Archive", id: "archive", href: "#archive" },
  { name: "Profile", id: "profile", href: "#profile" },
  { name: "Contact", id: "contact", href: "#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("work");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const trackedIds = ["work", "archive", "profile", "contact"];
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const openDrawer = useCallback(async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller || dialog.open) return;

    dialog.showModal();
    setIsDrawerOpen(true);

    if (
      typeof CSS === "undefined" ||
      !CSS.supports("scroll-initial-target", "nearest")
    ) {
      scroller.scrollTo({ left: 0, behavior: "instant" });
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
    } else {
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });
    }

    const maxLeft = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
    scroller.scrollTo({ left: maxLeft, behavior: "auto" });
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    if (!scroller) {
      dialog.close();
      setIsDrawerOpen(false);
      return;
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = Math.min(0.01, 1 / Math.max(window.innerWidth, 320));

    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries.at(-1);
        if (!latest || !dialog.open) return;

        if (latest.intersectionRatio < visibleThreshold) {
          dialog.close();
          setIsDrawerOpen(false);
        } else if (latest.intersectionRatio >= 0.99) {
          setIsDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] }
    );

    observer.observe(sheet);

    let removeScrollFallback: (() => void) | undefined;
    if (
      typeof CSS === "undefined" ||
      !CSS.supports("animation-timeline", "scroll()")
    ) {
      const handleScroll = () => {
        const max = Math.max(sheet.offsetWidth, 1);
        const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / max));
        dialog.style.setProperty("--drawer-backdrop", String(ratio));
      };
      scroller.addEventListener("scroll", handleScroll, { passive: true });
      removeScrollFallback = () => scroller.removeEventListener("scroll", handleScroll);
    }

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };

    const handleClose = () => {
      setIsDrawerOpen(false);
      dialog.style.setProperty("--drawer-backdrop", "0");
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("close", handleClose);

    return () => {
      observer.disconnect();
      removeScrollFallback?.();
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("close", handleClose);
    };
  }, [closeDrawer]);

  const resolveHref = (link: (typeof navLinks)[number]) => {
    if (link.id === "contact") return "#contact";
    return pathname === "/" ? link.href : `/${link.href}`;
  };

  return (
    <header className="w-full bg-bg">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-4 py-4 md:px-8 md:py-5 lg:gap-8">
        <Link
          href="/"
          className="shrink-0 text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent whitespace-nowrap"
        >
          <span className="lg:hidden">Ahmad K. Ibrahim</span>
          <span className="hidden lg:inline">Ahmad Kurniawan Ibrahim</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden shrink-0 items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === "/" && activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={resolveHref(link)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-[15px] font-semibold leading-[20px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent whitespace-nowrap ${
                  isActive
                    ? "text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-accent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <ThemeToggle />

          <a
            href="/ahmad-kurniawan-ibrahim-cv.pdf"
            download
            className="inline-flex items-center justify-center bg-field-invert px-[22px] py-[13px] text-[15px] font-semibold leading-[20px] text-field-invert-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
          >
            Resume CV
          </a>
        </nav>

        {/* Mobile / tablet bar actions */}
        <div className="flex shrink-0 items-center gap-4 lg:hidden">
          <ThemeToggle />
          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-controls="mobile-nav-drawer"
            aria-expanded={isDrawerOpen}
            className="py-2 text-[15px] font-semibold leading-[20px] text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
          >
            Menu
          </button>
        </div>
      </div>

      {/* Native top-layer swipe-to-dismiss mobile navigation drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation menu"
        className="mobile-drawer lg:hidden"
        onClick={(event) => {
          if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="mobile-drawer-scroller">
          <div className="mobile-drawer-spacer" aria-hidden="true" />
          <nav
            ref={sheetRef}
            aria-label="Mobile navigation"
            className="mobile-drawer-sheet justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between pb-8">
                <span className="text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-ink">
                  Navigation
                </span>
                <button
                  type="button"
                  autoFocus
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center bg-surface text-ink transition-colors duration-150 hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = pathname === "/" && activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <Link
                        href={resolveHref(link)}
                        onClick={closeDrawer}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center justify-between px-4 py-3.5 text-[20px] font-semibold leading-[26px] tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isActive
                            ? "bg-surface text-ink border-l-4 border-accent"
                            : "text-muted hover:bg-surface hover:text-ink"
                        }`}
                      >
                        <span>{link.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-8">
              <a
                href="/ahmad-kurniawan-ibrahim-cv.pdf"
                download
                onClick={closeDrawer}
                className="flex w-full items-center justify-center bg-field-invert px-6 py-4 text-[15px] font-semibold leading-[20px] text-field-invert-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Download CV (PDF)
              </a>
              <p className="mt-4 text-[14px] font-medium leading-[20px] text-muted">
                STIKOM EL-RAHMA · Batam
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
