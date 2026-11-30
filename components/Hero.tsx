"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { featuredProjects } from "@/data/projects";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const desktopTabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const activeProject = featuredProjects[activeIndex] ?? featuredProjects[0];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    orientation: "vertical" | "horizontal"
  ) => {
    const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";

    let targetIndex: number | null = null;
    if (event.key === nextKey) {
      targetIndex = (index + 1) % featuredProjects.length;
    } else if (event.key === prevKey) {
      targetIndex = (index - 1 + featuredProjects.length) % featuredProjects.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = featuredProjects.length - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      setActiveIndex(targetIndex);
      const list = orientation === "vertical" ? desktopTabsRef.current : mobileTabsRef.current;
      list[targetIndex]?.focus();
    }
  };

  return (
    <section
      id="home"
      className="mx-auto w-full max-w-[1440px] px-4 pt-3 pb-12 md:px-8 md:pt-7 md:pb-20"
    >
      <h1 className="type-hero-display text-ink">
        Ahmad Kurniawan
        <br />
        Ibrahim
      </h1>

      <div className="mt-4 grid grid-cols-1 gap-y-[18px] md:mt-9 lg:grid-cols-[440px_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-10 lg:gap-y-6 xl:grid-cols-[540px_minmax(0,1fr)]">
        {/* Intro statement */}
        <p className="type-lead max-w-[520px] text-muted lg:col-start-1 lg:row-start-1">
          Software Engineering student at STIKOM EL-RAHMA and Apple Developer Academy
          alumnus shipping iOS, Android, and full-stack web products.
        </p>

        {/* Stage Switcher: vertical StageTabs on desktop, horizontal underline tabs on mobile */}
        <div className="order-4 lg:order-none lg:col-start-1 lg:row-start-2">
          {/* Desktop vertical StageTabs */}
          <div
            role="tablist"
            aria-label="Featured showcase selector"
            aria-orientation="vertical"
            className="hidden flex-col gap-1 md:flex"
          >
            {featuredProjects.map((project, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    desktopTabsRef.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`hero-desktop-tab-${project.slug}`}
                  aria-selected={isSelected}
                  aria-controls={`hero-stage-panel-${project.slug}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index, "vertical")}
                  className={`flex w-full items-center gap-3 pl-3.5 pr-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isSelected
                      ? "bg-surface text-ink"
                      : "bg-transparent text-muted hover:bg-surface/60 hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-7 w-1 shrink-0 transition-colors duration-150 ${
                      isSelected ? "bg-accent" : "bg-surface-alt"
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate text-[15px] font-semibold leading-[20px] ${
                        isSelected ? "text-ink" : "text-muted"
                      }`}
                    >
                      {project.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] font-medium leading-[20px] text-muted">
                      {project.stageMeta ?? project.platformMeta}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile single-row horizontal tabs */}
          <div
            role="tablist"
            aria-label="Featured showcase selector"
            aria-orientation="horizontal"
            className="flex items-start gap-4 overflow-x-auto no-scrollbar md:hidden"
          >
            {featuredProjects.map((project, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    mobileTabsRef.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`hero-mobile-tab-${project.slug}`}
                  aria-selected={isSelected}
                  aria-controls={`hero-stage-panel-${project.slug}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index, "horizontal")}
                  className={`tab-underline-item flex-none px-1 pt-2 pb-2.5 text-[15px] font-semibold leading-[20px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isSelected ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {project.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions: placed before switcher on mobile for instant action above the fold */}
        <div className="order-3 flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center md:gap-6 lg:order-none lg:col-start-1 lg:row-start-3">
          <Link
            href={`/projects/${activeProject.slug}`}
            className="inline-flex w-full items-center justify-center gap-2.5 bg-accent px-6 py-3.5 text-[15px] font-semibold leading-[20px] text-field-invert-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:w-auto"
          >
            <span>Read {activeProject.title} case study</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-5 md:gap-6">
            <a
              href="/ahmad-kurniawan-ibrahim-cv.pdf"
              download
              className="text-[15px] font-semibold leading-[20px] text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Download CV
            </a>
            <a
              href="https://github.com/ahwan18"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold leading-[20px] text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Active Stage Visual Panel */}
        <div className="order-5 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-3">
          <div
            key={activeProject.slug}
            role="tabpanel"
            id={`hero-stage-panel-${activeProject.slug}`}
            aria-labelledby={`hero-desktop-tab-${activeProject.slug}`}
            className="stage-fade-enter flex flex-col gap-2.5 md:gap-3"
          >
            <Link
              href={`/projects/${activeProject.slug}`}
              className="group relative block aspect-[16/9] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent xl:h-[448px] xl:aspect-auto"
              style={{ backgroundColor: activeProject.imageMountBg ?? "#17191c" }}
              aria-label={`Open ${activeProject.title} case study`}
            >
              {activeProject.image && (
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} product showcase`}
                  fill
                  loading={activeIndex === 0 ? "eager" : undefined}
                  fetchPriority={activeIndex === 0 ? "high" : undefined}
                  sizes="(min-width: 1024px) 58vw, 95vw"
                  className={
                    activeProject.imageFit === "contain"
                      ? "object-contain p-4 md:p-8"
                      : "object-cover"
                  }
                />
              )}
            </Link>
            <p className="text-[14px] font-medium leading-[20px] text-muted">
              {activeProject.stageCaption ?? activeProject.objective}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
