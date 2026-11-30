"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArchiveFilterKey, archiveProjects } from "@/data/projects";

const filterOptions: { key: ArchiveFilterKey; label: string }[] = [
  { key: "All", label: `All (${archiveProjects.length})` },
  { key: "Full-stack", label: "Full-stack" },
  { key: "Android", label: "Android" },
  { key: "Web", label: "Web" },
  { key: "macOS & iOS", label: "macOS & iOS" },
];

export function ProjectsShowcase() {
  const [selectedFilter, setSelectedFilter] = useState<ArchiveFilterKey>("All");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleProjects =
    selectedFilter === "All"
      ? archiveProjects
      : archiveProjects.filter((project) => project.archiveFilter === selectedFilter);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let targetIndex: number | null = null;
    if (event.key === "ArrowRight") {
      targetIndex = (index + 1) % filterOptions.length;
    } else if (event.key === "ArrowLeft") {
      targetIndex = (index - 1 + filterOptions.length) % filterOptions.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = filterOptions.length - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      const chosen = filterOptions[targetIndex];
      setSelectedFilter(chosen.key);
      tabRefs.current[targetIndex]?.focus();
      tabRefs.current[targetIndex]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  };

  return (
    <section
      id="archive"
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-4 pt-12 pb-10 md:gap-6 md:px-8 md:pt-24 md:pb-20"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <h2 className="type-h2 text-ink">Android, web &amp; macOS builds</h2>

        <div
          role="tablist"
          aria-label="Filter archive builds by platform"
          className="flex flex-nowrap items-start gap-5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {filterOptions.map((option, index) => {
            const isSelected = selectedFilter === option.key;
            return (
              <button
                key={option.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`archive-tab-${option.key}`}
                aria-selected={isSelected}
                aria-controls="archive-rows-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedFilter(option.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`tab-underline-item flex-none px-1 pt-2 pb-2.5 text-[15px] font-semibold leading-[20px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isSelected ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="archive-rows-panel"
        role="tabpanel"
        aria-labelledby={`archive-tab-${selectedFilter}`}
        className="flex flex-col gap-[6px]"
      >
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col gap-2.5 bg-surface p-5 transition-colors duration-150 hover:bg-hover lg:grid lg:grid-cols-[280px_minmax(0,1fr)_280px_auto] lg:items-center lg:gap-8 lg:px-7 lg:py-6"
          >
            {/* Mobile top row / Desktop identity column */}
            <div className="flex items-baseline justify-between gap-3 lg:flex-col lg:items-start lg:gap-0.5">
              <h3 className="text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-ink lg:text-[24px] lg:leading-[30px] lg:tracking-[-0.012em]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="text-[14px] font-medium leading-[20px] text-muted">
                {project.platformMeta}
              </p>
            </div>

            {/* Summary */}
            <p className="text-[17px] leading-[26px] text-ink">
              {project.objective}
            </p>

            {/* Bottom row on mobile / Stack & CTA on desktop */}
            <div className="flex items-center justify-between gap-4 lg:contents">
              <p className="min-w-0 flex-1 text-[14px] font-medium leading-[20px] text-muted lg:flex-none">
                {project.techStack.slice(0, 4).join(" · ")}
              </p>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold leading-[20px] text-accent-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent whitespace-nowrap"
                >
                  <span>{project.ctaLabel ?? "Open"}</span>
                  <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold leading-[20px] text-accent-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent whitespace-nowrap"
                >
                  <span>{project.ctaLabel ?? "Case study"}</span>
                  <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
