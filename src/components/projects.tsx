import Image from "next/image";
import { Suspense } from "react";
import { ExternalIcon } from "@/components/external-icon";
import { SectionLabel } from "@/components/section-label";
import { showcase, site } from "@/data/site";
import { getFeaturedProjects, type Project } from "@/lib/github";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative scroll-mt-16 overflow-hidden border-t border-tide/15"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-0 select-none font-serif text-[clamp(9rem,22vw,20rem)] italic leading-none text-shelf/20"
      >
        02
      </span>

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <SectionLabel index="02" className="text-tide">
              Work
            </SectionLabel>
            <h2
              id="work-title"
              className="mt-5 font-serif text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.95] tracking-[-0.03em] text-paper"
            >
              Selected <span className="italic text-accent">work</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist md:pb-2 md:text-right">
            Some of my works so far.
          </p>
        </div>

        <div className="mt-12">
          <ShowcaseBlock />

          <div className="mt-16">
            <Suspense fallback={<ProjectsSkeleton />}>
              <ProjectList />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseBlock() {
  return (
    <article aria-labelledby="showcase-title" className="border-t border-tide/15 pt-10 lg:pt-12">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
        <div>
          <p className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] text-tide">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            Featured build · Live site
          </p>
          <h3
            id="showcase-title"
            className="mt-4 font-serif text-[clamp(2.8rem,5.6vw,4.6rem)] leading-none tracking-[-0.03em] text-paper"
          >
            {showcase.name}
            <span className="text-accent">.</span>
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
            {showcase.description}
          </p>
        </div>

        <div className="lg:pb-1">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.16em] text-tide">
            {showcase.tags.map((tag, index) => (
              <span key={tag} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-tide/40">
                    /
                  </span>
                ) : null}
                {tag}
              </span>
            ))}
          </p>

          <a
            href={showcase.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent-solid px-5 text-sm font-medium text-paper transition-colors hover:bg-accent-solid-hover"
          >
            Visit {showcase.displayUrl}
            <ExternalIcon className="size-3.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <p className="mt-4 max-w-xs text-xs leading-relaxed text-tide">{showcase.note}</p>
        </div>
      </div>

      <figure className="mt-8">
        <a
          href={showcase.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${showcase.name} live site (opens in a new tab)`}
          className="group grid gap-5 md:grid-cols-[minmax(0,1fr)_10rem] md:items-end lg:grid-cols-[minmax(0,1fr)_11rem] lg:gap-8"
        >
          <div className="overflow-hidden rounded-lg border border-tide/25 bg-abyss transition-colors group-hover:border-tide/60">
            <div className="flex items-center gap-3 border-b border-tide/20 bg-shelf/20 px-4 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2 rounded-full bg-tide/30" />
                <span className="size-2 rounded-full bg-tide/30" />
                <span className="size-2 rounded-full bg-tide/30" />
              </span>
              <span className="truncate text-[11px] tracking-wide text-tide">
                {showcase.displayUrl}
              </span>
              <span className="ml-auto hidden items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-tide sm:flex">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                Live
              </span>
            </div>
            <Image
              src={showcase.desktop.src}
              alt={showcase.desktop.alt}
              width={showcase.desktop.width}
              height={showcase.desktop.height}
              sizes="(min-width: 1152px) 880px, (min-width: 768px) calc(100vw - 240px), calc(100vw - 40px)"
              className="block w-full"
            />
          </div>

          <div className="hidden md:block">
            <div className="overflow-hidden rounded-lg border border-tide/25 bg-abyss">
              <Image
                src={showcase.mobile.src}
                alt={showcase.mobile.alt}
                width={showcase.mobile.width}
                height={showcase.mobile.height}
                sizes="(min-width: 1024px) 176px, 160px"
                className="block w-full"
              />
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-tide">On a phone</p>
          </div>
        </a>

        <figcaption className="mt-4 flex flex-col gap-1.5 text-xs leading-relaxed text-tide sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <span>Landing page for a children&apos;s tutoring service in Bogor, Indonesia.</span>
          <span className="shrink-0">Screenshots · {showcase.displayUrl}</span>
        </figcaption>
      </figure>
    </article>
  );
}

async function ProjectList() {
  const { projects, stale } = await getFeaturedProjects();

  if (projects.length === 0) {
    return (
      <div className="border-y border-tide/15 py-16">
        <p className="font-serif text-3xl text-paper">Nothing picked yet.</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
          The public repos are still up on GitHub, though.
        </p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline decoration-tide/50 underline-offset-4 transition-colors hover:decoration-accent"
        >
          Open GitHub profile
          <ExternalIcon className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    );
  }

  return (
    <>
      <p className="text-[10px] uppercase tracking-[0.2em] text-tide">More from GitHub</p>
      <ol className="mt-4 border-t border-tide/15">
        {projects.map((project, index) => (
          <li key={project.slug} className="border-b border-tide/15">
            <ProjectRow project={project} index={index + 1} />
          </li>
        ))}
      </ol>

      {stale ? (
        <p role="status" className="mt-4 text-xs leading-relaxed text-mist">
          GitHub metadata didn&apos;t load on the last refresh, so this is the saved copy.
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-mist">These are the public repos I&apos;ve picked so far.</p>
        <a
          href={`${site.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline decoration-tide/50 underline-offset-4 transition-colors hover:decoration-accent"
        >
          More repos on GitHub
          <ExternalIcon className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const repositoryLabel = `Source code for ${project.name}`;

  return (
    <article className="grid gap-8 py-12 md:grid-cols-[144px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1.25fr)_minmax(220px,0.7fr)] lg:gap-12">
      <div className="flex items-center gap-5 md:flex-col md:items-start md:gap-6">
        <p
          aria-hidden="true"
          className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] italic leading-none text-tide/50"
        >
          {String(index).padStart(2, "0")}
        </p>

        {project.preview ? (
          <a
            href={project.homepage ?? project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} live site preview (opens in a new tab)`}
            className="group block w-28 shrink-0 overflow-hidden rounded-lg border border-tide/25 bg-abyss transition-colors hover:border-tide/60 md:w-full"
          >
            <Image
              src={project.preview.src}
              alt={project.preview.alt}
              width={project.preview.width}
              height={project.preview.height}
              sizes="(min-width: 1024px) 160px, (min-width: 768px) 144px, 112px"
              className="block aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </a>
        ) : null}
      </div>

      <div>
        <h3 className="font-serif text-[clamp(2.6rem,4.6vw,4.1rem)] leading-none tracking-[-0.03em] text-paper">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-transparent decoration-1 underline-offset-[8px] transition-colors hover:text-accent hover:decoration-tide"
          >
            {project.name}
            <span className="text-accent">.</span>
            <span className="sr-only"> (opens GitHub in a new tab)</span>
          </a>
        </h3>

        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist">{project.description}</p>

        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.16em] text-tide">
          {project.tags.map((tag, tagIndex) => (
            <span key={tag} className="flex items-center gap-3">
              {tagIndex > 0 ? (
                <span aria-hidden="true" className="text-tide/40">
                  /
                </span>
              ) : null}
              {tag}
            </span>
          ))}
        </p>
      </div>

      <div className="flex flex-col gap-7 md:col-start-2 lg:col-start-3 lg:justify-between">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs sm:max-w-sm lg:grid-cols-1">
          {project.language ? (
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-tide">Language</dt>
              <dd className="mt-2 text-mist">{project.language}</dd>
            </div>
          ) : null}
          {project.license ? (
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-tide">License</dt>
              <dd className="mt-2 text-mist">{project.license}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-tide">Last updated</dt>
            <dd className="mt-2 text-mist">
              <time dateTime={project.pushedAt}>
                {dateFormatter.format(new Date(project.pushedAt))}
              </time>
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          {project.homepage ? (
            <a
              href={project.homepage}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent-solid px-5 text-sm font-medium text-paper transition-colors hover:bg-accent-solid-hover"
            >
              Open live
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${repositoryLabel} (opens in a new tab)`}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-tide/40 px-5 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent"
          >
            View code
          </a>
        </div>
      </div>
    </article>
  );
}

function ProjectsSkeleton() {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.2em] text-tide">More from GitHub</p>
      <p role="status" className="sr-only">
        Loading projects from GitHub.
      </p>
      <div aria-hidden="true" className="mt-4 border-t border-tide/15">
        <div className="grid gap-8 border-b border-tide/15 py-12 md:grid-cols-[144px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1.25fr)_minmax(220px,0.7fr)] lg:gap-12">
          <div className="flex items-center gap-5 md:flex-col md:items-start md:gap-6">
            <div className="skeleton h-8 w-12 bg-shelf" />
            <div className="skeleton aspect-[16/10] w-28 shrink-0 bg-shelf/70 md:w-full" />
          </div>
          <div>
            <div className="skeleton h-10 w-52 bg-shelf" />
            <div className="skeleton mt-6 h-3 w-full max-w-md bg-shelf/70" />
            <div className="skeleton mt-3 h-3 w-3/4 max-w-sm bg-shelf/70" />
            <div className="skeleton mt-6 h-2.5 w-48 bg-shelf/60" />
          </div>
          <div className="flex flex-col gap-6 md:col-start-2 lg:col-start-3">
            <div className="space-y-3">
              <div className="skeleton h-2.5 w-20 bg-shelf/60" />
              <div className="skeleton h-3 w-28 bg-shelf/70" />
            </div>
            <div className="flex gap-3">
              <div className="skeleton h-11 w-32 bg-shelf/70" />
              <div className="skeleton h-11 w-24 bg-shelf/50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
