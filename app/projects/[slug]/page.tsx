import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getAbsoluteUrl } from "@/lib/site";
import { BackButton } from "../../../components/BackButton";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

function buildProjectSeoTitle(project: (typeof projects)[number]) {
  const objectiveSummary = project.objective
    .replace(/\.$/, "")
    .split(/(?:\s+using\b|\s+with\b|\s+for\b|\s+designed\b|\s+that\b)/i)[0]
    .trim();

  return `${project.title} - ${objectiveSummary}`;
}

function buildProjectDescription(project: (typeof projects)[number]) {
  const description = `${project.objective} ${project.results}`.trim();

  return description.length > 160
    ? `${description.slice(0, 157).trimEnd()}...`
    : description;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const title = buildProjectSeoTitle(project);
  const description = buildProjectDescription(project);
  const url = getAbsoluteUrl(`/projects/${project.slug}`);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title,
      description,
      images: [
        {
          url: getAbsoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${project.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [getAbsoluteUrl("/twitter-image")],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const currentIndex = projects.findIndex((p) => p.slug === resolvedParams.slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const backHref = project.featured ? "/#work" : "/#archive";

  const metadataRows = [
    { label: "Status", value: project.status },
    { label: "Validation", value: project.validationLabel },
    { label: "Platform", value: project.platformSummary },
    { label: "Roles", value: project.roles.join(" · ") },
  ];

  return (
    <article className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 pt-3 pb-12 md:gap-11 md:px-8 md:pt-7 md:pb-24">
      <BackButton href={backHref} />

      {/* Header Split */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="flex min-w-0 flex-1 flex-col gap-3 md:gap-4">
          <h1 className="type-hero-display text-ink max-w-[820px]">
            {project.title}
          </h1>
          <p className="type-lead max-w-[720px] text-muted">{project.objective}</p>
        </div>

        {/* Desktop top-right specification metadata */}
        <dl className="hidden w-full max-w-[440px] shrink-0 flex-col gap-3.5 lg:flex">
          {metadataRows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-6"
            >
              <dt className="text-[14px] font-medium leading-[20px] text-muted whitespace-nowrap">
                {row.label}
              </dt>
              <dd className="text-right text-[15px] font-semibold leading-[20px] text-ink">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Full Display Stage */}
      {project.image ? (
        <div
          className="relative h-[201px] w-full overflow-hidden sm:h-[360px] md:h-[520px] lg:h-[774px]"
          style={{ backgroundColor: project.imageMountBg ?? "#17191c" }}
        >
          <Image
            src={project.image}
            alt={`${project.title} full showcase`}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1440px) 1376px, 95vw"
            className={
              project.imageFit === "contain"
                ? "object-contain p-5 sm:p-10 md:p-16"
                : "object-cover"
            }
          />
        </div>
      ) : (
        <div className="flex min-h-[240px] w-full flex-col justify-between gap-8 bg-featured-bg p-6 text-featured-ink md:min-h-[380px] md:p-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] font-medium leading-[20px] text-featured-accent">
              {project.platformMeta}
            </p>
            <p className="text-[14px] font-medium leading-[20px] text-featured-muted">
              {project.validationLabel}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.025em] text-featured-ink">
              {project.platformSummary}
            </p>
            <p className="max-w-[760px] text-[17px] leading-[26px] text-featured-muted">
              {project.results}
            </p>
          </div>

          {project.link && (
            <div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-[15px] font-semibold leading-[20px] text-field-invert-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{project.ctaLabel ?? "Open project"}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* 3-Item Outcome Proof Strip */}
      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-3 md:gap-4">
        {project.proofStrip.map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-0.5 bg-surface px-4 py-3.5 md:gap-1 md:px-6 md:py-[22px]"
          >
            <p className="text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-ink md:text-[24px] md:leading-[30px] md:tracking-[-0.012em]">
              {item.title}
            </p>
            <p className="text-[14px] font-medium leading-[20px] text-muted md:text-[17px] md:font-normal md:leading-[26px]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Editorial Narrative & Left Technical Rail */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-12">
        <aside className="order-2 flex flex-col gap-7 lg:order-1">
          {/* Mobile metadata summary */}
          <dl className="flex flex-col gap-2 lg:hidden">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[14px] font-medium leading-[20px] text-muted">
                Stack
              </dt>
              <dd className="text-right text-[15px] font-semibold leading-[20px] text-ink">
                {project.techStack.slice(0, 5).join(" · ")}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[14px] font-medium leading-[20px] text-muted">
                Roles
              </dt>
              <dd className="text-right text-[15px] font-semibold leading-[20px] text-ink">
                {project.roles.join(" · ")}
              </dd>
            </div>
          </dl>

          <div className="hidden flex-col gap-2 lg:flex">
            <h2 className="type-card text-ink">Tech stack</h2>
            <ul className="flex flex-col gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="text-[17px] leading-[26px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="type-card text-ink">Evidence</h2>
            <ul className="flex flex-col gap-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="text-[17px] leading-[26px] text-muted"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {project.link && (
            <div className="pt-1">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-field-invert px-[22px] py-[13px] text-[15px] font-semibold leading-[20px] text-field-invert-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{project.ctaLabel ?? "Open project"}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </aside>

        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <section className="flex flex-col gap-3">
            <h2 className="type-card text-ink md:text-[40px] md:leading-[44px] md:tracking-[-0.022em]">
              Product objective
            </h2>
            <p className="max-w-[840px] text-[17px] leading-[26px] text-muted">
              {project.problemStatement}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="type-h3 text-ink">
              Engineering &amp; interaction highlights
            </h2>
            <p className="max-w-[840px] text-[17px] leading-[26px] text-muted">
              {project.engineeringHighlight}
            </p>
            <p className="max-w-[840px] text-[17px] leading-[26px] text-ink">
              Outcome: {project.results}
            </p>
          </section>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="flex items-center justify-between gap-4 bg-featured-bg px-5 py-4.5 text-featured-ink transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-7 md:py-6"
          >
            <div className="min-w-0">
              <p className="text-[14px] font-medium leading-[20px] text-featured-accent">
                Next case study
              </p>
              <p className="mt-0.5 truncate text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-featured-ink">
                {nextProject.nextLabel}
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-featured-accent"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
