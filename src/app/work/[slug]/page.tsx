import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  getNextProject,
  getProjectBySlug,
  projects,
} from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <article className="min-h-screen bg-[#0d0d0d] pt-28 pb-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono-index text-xs tracking-wider text-white/70 transition-colors hover:text-[#ff5500]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          BACK TO PROJECTS
        </Link>

        {/* Title & metadata */}
        <header className="mt-8 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono-index text-[11px] tracking-wider text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display mt-6 text-4xl uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {project.overview}
          </p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono-index text-[11px] uppercase tracking-widest text-white/50">
                Client
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white">
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="font-mono-index text-[11px] uppercase tracking-widest text-white/50">
                Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono-index text-[11px] uppercase tracking-widest text-white/50">
                Year
              </dt>
              <dd className="mt-1.5 font-mono-index text-sm text-white">
                {project.year}
              </dd>
            </div>
          </dl>
        </header>

        {/* Hero visual */}
        <div className="my-12 overflow-hidden rounded-2xl border border-white/10 bg-[#161616]">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="aspect-[16/8.5] w-full object-cover object-center"
          />
        </div>

        {/* Challenge / Approach */}
        <div className="grid gap-10 border-b border-white/10 pb-14 md:grid-cols-2">
          <div>
            <p className="font-mono-index text-xs tracking-[0.2em] text-[#ff5500]">
              {"// CHALLENGE"}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              {project.challenge}
            </p>
          </div>
          <div>
            <p className="font-mono-index text-xs tracking-[0.2em] text-[#ff5500]">
              {"// APPROACH"}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              {project.approach}
            </p>
          </div>
        </div>

        {/* Outcomes & Stack */}
        <div className="grid gap-10 border-b border-white/10 py-14 md:grid-cols-2">
          <div>
            <p className="font-mono-index text-xs tracking-[0.2em] text-[#ff5500]">
              {"// OUTCOMES"}
            </p>
            <ul className="mt-5 flex flex-col gap-3.5">
              {project.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-white/85 sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#ff5500]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-index text-xs tracking-[0.2em] text-[#ff5500]">
              {"// STACK"}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 font-mono-index text-xs text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Next Project CTA */}
        <div className="pt-14">
          <p className="font-mono-index text-xs tracking-[0.2em] text-white/50">
            NEXT PROJECT
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group mt-3 inline-flex items-center gap-4 font-display text-3xl uppercase tracking-tight text-white transition-colors hover:text-[#ff5500] sm:text-5xl"
          >
            <span>{nextProject.title}</span>
            <ArrowUpRight
              className="h-8 w-8 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-10 sm:w-10"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
