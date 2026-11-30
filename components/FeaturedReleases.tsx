import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { RevealItem } from "./RevealItem";

export function FeaturedReleases() {
  const showcasePair = featuredProjects.filter((p) => p.slug !== "dreamrank");
  const flagship = featuredProjects.find((p) => p.slug === "dreamrank");

  return (
    <section
      id="work"
      className="w-full bg-featured-bg text-featured-ink"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-7 px-4 pt-12 pb-14 md:gap-12 md:px-8 md:py-24">
        {/* Chapter Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="type-h1 text-featured-ink md:max-w-[680px]">
            Selected iOS releases
          </h2>
          <p className="type-lead text-featured-muted md:max-w-[520px]">
            Built natively with SwiftUI, CoreML, and Apple Vision at Apple Developer Academy @ Batam.
          </p>
        </div>

        {/* Two-column Studio Mount Showcases (HueMen & S.I.R.A.J) */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-10">
          {showcasePair.map((project, index) => (
            <RevealItem key={project.id} delayMs={index * 90}>
              <article className="flex flex-col gap-3 md:gap-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="block bg-featured-surface p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-7"
                  aria-label={`View ${project.title} case study`}
                >
                  <div
                    className="relative h-[140px] w-full sm:h-[180px] md:h-[224px]"
                    style={{ backgroundColor: project.imageMountBg ?? "#17191c" }}
                  >
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={`${project.title} TestFlight showcase`}
                        fill
                        loading="lazy"
                        sizes="(min-width: 768px) 44vw, 90vw"
                        className="object-contain"
                      />
                    )}
                  </div>
                </Link>

                <h3 className="text-[24px] font-semibold leading-[30px] tracking-[-0.012em] text-featured-ink md:text-[40px] md:leading-[44px] md:tracking-[-0.022em]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-featured-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-[14px] font-medium leading-[20px] text-featured-accent">
                  {project.featuredMeta ?? project.stageMeta}
                </p>

                <p className="max-w-[640px] text-[17px] leading-[26px] text-featured-muted">
                  {project.objective}
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-0.5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold leading-[20px] text-featured-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
                  </Link>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold leading-[20px] text-featured-ink transition-colors duration-150 hover:text-featured-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>View GitHub</span>
                      <ArrowUpRight className="h-[15px] w-[15px]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </RevealItem>
          ))}
        </div>

        {/* Flagship App Store Strip (DreamRank) */}
        {flagship && (
          <RevealItem delayMs={120}>
            <div className="flex flex-col gap-2 bg-featured-surface p-4 md:flex-row md:items-center md:justify-between md:px-7 md:py-[22px]">
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-5">
                <p className="text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-featured-ink whitespace-nowrap">
                  {flagship.title} · App Store
                </p>
                <p className="text-[14px] font-medium leading-[20px] text-featured-muted md:text-[17px] md:font-normal md:leading-[26px]">
                  HealthKit sleep tracking &amp; CloudKit quests validated with 30+ users
                </p>
              </div>
              <Link
                href={`/projects/${flagship.slug}`}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold leading-[20px] text-featured-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent whitespace-nowrap"
              >
                <span>Read DreamRank case study</span>
                <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
              </Link>
            </div>
          </RevealItem>
        )}
      </div>
    </section>
  );
}
