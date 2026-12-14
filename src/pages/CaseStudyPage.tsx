import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { ProjectMedia } from '../components/ProjectMedia';
import { Reveal } from '../components/Reveal';
import { PROFILE, PROJECTS, RESEARCH_PAPERS } from '../data/portfolioData';

interface CaseStudyPageProps {
  slug: string;
  onBackToProjects: () => void;
  onSelectCaseStudy: (slug: string) => void;
  onEnquireProject: (projectTitle: string) => void;
}

export function CaseStudyPage({
  slug,
  onBackToProjects,
  onSelectCaseStudy,
  onEnquireProject,
}: CaseStudyPageProps) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index] ?? PROJECTS[0];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const isKilifisher = project.slug === 'kilifisher';

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 lg:px-8 lg:py-16 space-y-12">
      {/* Breadcrumb / Back */}
      <div>
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3D444B] transition-colors hover:text-[#5D8210] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all projects</span>
        </button>
      </div>

      {/* Header */}
      <header className="space-y-5 border-b border-[#E2E5DC] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F676F]">
          <span className="font-semibold text-[#5D8210]">{project.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{project.sector}</span>
          <span aria-hidden="true">·</span>
          <span>{project.yearOrPeriod}</span>
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
          {project.title}
        </h1>

        <p className="max-w-3xl text-base leading-[1.7] text-[#3D444B]">{project.summary}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="text-xs text-[#3D444B]">
            <span className="font-semibold text-[#121619]">Specific Role: </span>
            <span>{project.roleAttribution}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#5D8210] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4C6B0C]"
              >
                <span>{project.liveLabel ?? 'Open live project'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onEnquireProject(`Similar engagement to: ${project.title}`)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-white px-4 py-2 text-xs font-semibold text-[#121619] transition-colors hover:border-[#5D8210] hover:text-[#5D8210] cursor-pointer"
            >
              <span>Discuss a similar project</span>
            </button>
          </div>
        </div>
      </header>

      {/* Overview & Problem */}
      <Reveal>
        <ProjectMedia
          imagePath={project.imagePath}
          imageAlt={project.imageAlt}
          projectTitle={project.title}
          className="project-media--case-study"
        />
      </Reveal>

      <section className="grid gap-8 md:grid-cols-2">
        <Reveal className="h-full">
          <div className="h-full rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
              01. Project Overview
            </h2>
            <p className="text-sm leading-[1.7] text-[#3D444B]">{project.caseStudy.overview}</p>
          </div>
        </Reveal>

        <Reveal className="h-full" delayMs={70}>
          <div className="h-full rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
              02. Problem &amp; Operational Need
            </h2>
            <p className="text-sm leading-[1.7] text-[#3D444B]">{project.caseStudy.problem}</p>
          </div>
        </Reveal>
      </section>

      {/* Responsibilities & Methods */}
      <section className="grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-7 h-full">
        <div className="h-full rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-4">
          <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
            03. Specific Responsibilities
          </h2>
          <ul className="space-y-3">
            {project.caseStudy.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121619]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#5D8210]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div></Reveal>

        <Reveal className="md:col-span-5 h-full" delayMs={70}>
        <div className="h-full rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] p-6 sm:p-7 space-y-4">
          <h2 className="text-xs font-semibold tracking-wide text-[#5D8210]">
            04. Technologies &amp; Methods
          </h2>
          <ul className="space-y-2.5">
            {project.caseStudy.technologiesAndMethods.map((tech) => (
              <li
                key={tech}
                className="border-b border-[#D6DCCB] pb-2 text-sm text-[#3D444B] last:border-b-0 last:pb-0"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div></Reveal>
      </section>

      {/* Deliverables & Results */}
      <section className="grid gap-8 md:grid-cols-2">
        <Reveal className="h-full">
        <div className="h-full rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-4">
          <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
            05. Concrete Deliverables
          </h2>
          <ul className="space-y-2.5">
            {project.caseStudy.deliverables.map((del) => (
              <li
                key={del}
                className="border-b border-[#E2E5DC]/80 pb-2 text-sm text-[#3D444B] last:border-b-0 last:pb-0"
              >
                {del}
              </li>
            ))}
          </ul>
        </div></Reveal>

        <Reveal className="h-full" delayMs={70}>
        <div className="h-full rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-4">
          <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
            06. Results &amp; Evidence
          </h2>
          <ul className="space-y-3">
            {project.caseStudy.resultsAndEvidence.map((res) => (
              <li key={res} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121619]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#5D8210]" />
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </div></Reveal>
      </section>

      {/* Kilifisher Companion Papers if viewing Kilifisher */}
      {isKilifisher && (
        <section className="rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#A85E06]">
                Companion Academic Publications
              </p>
              <h2 className="font-display text-xl font-bold text-[#121619]">
                Kilifisher 3-Paper Research Series
              </h2>
            </div>
            <a
              href={PROFILE.academiaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5D8210] hover:underline"
            >
              <span>View Academia.edu profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[#D6DCCB]">
            {RESEARCH_PAPERS.map((paper) => (
              <div
                key={paper.index}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between first:pt-0 last:pb-0"
              >
                <div className="space-y-1 max-w-2xl">
                  <p className="text-xs font-mono text-[#A85E06] tabular-nums">
                    Paper {paper.index} · {paper.publicationType}
                  </p>
                  <p className="text-sm font-semibold text-[#121619]">{paper.title}</p>
                  <p className="text-xs text-[#3D444B]">{paper.highlights}</p>
                </div>
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5D8210] whitespace-nowrap shrink-0 hover:underline"
                >
                  <span>Read paper</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Confidentiality & Attribution Note */}
      {project.caseStudy.privacyNote && (
        <div className="rounded-lg border border-[#E2E5DC] bg-[#FAFAF8] px-5 py-4 text-xs leading-relaxed text-[#5F676F]">
          <span className="font-semibold text-[#121619]">Scope &amp; Confidentiality Note: </span>
          {project.caseStudy.privacyNote}
        </div>
      )}

      {/* Next Case Study Footer */}
      <div className="flex flex-col gap-4 border-t border-[#E2E5DC] pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-[#5F676F]">Next case study</p>
          <p className="font-display text-lg font-semibold text-[#C9760E]">{nextProject.title}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelectCaseStudy(nextProject.slug)}
          className="inline-flex items-center gap-2 rounded-md border border-[#CFD5C5] bg-white px-4 py-2.5 text-xs font-semibold text-[#121619] whitespace-nowrap shrink-0 transition-colors hover:border-[#5D8210] hover:text-[#5D8210] cursor-pointer"
        >
          <span>Open next case study</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
