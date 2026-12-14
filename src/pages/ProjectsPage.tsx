import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { PROFILE, PROJECTS, RESEARCH_PAPERS } from '../data/portfolioData';
import { ProjectMedia } from '../components/ProjectMedia';
import { Reveal } from '../components/Reveal';
import type { ProjectCategory } from '../types/portfolio';

interface ProjectsPageProps {
  onSelectCaseStudy: (slug: string) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'research-ict', label: 'Research & Technical Systems' },
  { id: 'ngo-institutional', label: 'NGO & Institutional' },
  { id: 'business-digital', label: 'Digital Business Platforms' },
  { id: 'creative-brands', label: 'Creative & Personal Brands' },
];

export function ProjectsPage({ onSelectCaseStudy }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const showResearchSection =
    activeCategory === 'all' || activeCategory === 'research-ict';

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16 space-y-16">
      {/* Intro Statement */}
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
          04. Selected Digital, Research &amp; Development Work
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
          Case studies, digital platforms, and published research.
        </h1>
        <p className="text-base leading-[1.7] text-[#3D444B]">
          A collection of digital platforms, organisational websites, technology initiatives and
          research projects I have built or contributed to. Across different sectors, I focus on
          translating ideas and organisational needs into practical systems, structured information
          and verifiable outputs—with my specific contribution stated clearly for each project.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="space-y-8">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-1.5 rounded-lg border border-[#E2E5DC] bg-[#F3F5EE] p-1.5 w-fit"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeCategory === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(opt.id)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#5D8210] text-white'
                    : 'text-[#3D444B] hover:bg-white hover:text-[#121619]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} className="h-full" delayMs={Math.min(index, 5) * 55}>
              <article
                className={`flex h-full flex-col justify-between rounded-xl border bg-white p-6 sm:p-7 transition-colors hover:border-[#7BA623] ${
                  project.featured ? 'border-[#CBD4BA]' : 'border-[#E2E5DC]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F676F]">
                    <span className="font-semibold text-[#5D8210]">{project.categoryLabel}</span>
                    <span>{project.yearOrPeriod}</span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold tracking-tight text-[#C9760E]">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#5F676F]">{project.sector}</p>
                  </div>

                  <ProjectMedia
                    imagePath={project.imagePath}
                    imageAlt={project.imageAlt}
                    projectTitle={project.title}
                  />

                  <p className="text-sm leading-relaxed text-[#3D444B]">{project.summary}</p>

                  <div className="rounded-lg bg-[#FAFAF8] border border-[#E2E5DC] px-4 py-3 text-xs space-y-1">
                    <p className="text-[#121619]">
                      <span className="font-semibold">Contribution: </span>
                      {project.roleAttribution}
                    </p>
                    <p className="text-[#5F676F]">{project.tags.join(' · ')}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 pt-3 border-t border-[#E2E5DC]">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(project.slug)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#5D8210] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
                  >
                    <span>View case study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#121619] hover:text-[#A85E06]"
                    >
                      <span>{project.liveLabel ?? 'Visit website'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dedicated Kilifisher 3-Paper Research Series Section */}
      {showResearchSection && (
        <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
                Research, Publications &amp; Technical Innovation
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
                Kilifisher Research Series — Kilifi County, Kenya
              </h2>
              <p className="text-sm leading-relaxed text-[#3D444B]">
                Three related research papers examining the engineering design, socioeconomic
                well-being impact, and sustainable governance implications of an ICT-enabled
                fisheries management system.
              </p>
            </div>
            <a
              href={PROFILE.academiaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-white px-4 py-2 text-xs font-semibold text-[#121619] whitespace-nowrap shrink-0 hover:border-[#5D8210] hover:text-[#5D8210]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#5D8210]" />
              <span>View Academia.edu profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[#E2E5DC] rounded-xl border border-[#E2E5DC] bg-white">
            {RESEARCH_PAPERS.map((paper) => (
              <div
                key={paper.index}
                className="grid gap-6 p-6 sm:p-7 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-9 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F676F]">
                    <span className="font-mono font-semibold text-[#A85E06] tabular-nums">
                      Paper {paper.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{paper.publicationType}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#121619]">
                    {paper.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3D444B]">{paper.focus}</p>
                  <p className="text-xs font-semibold text-[#5D8210]">{paper.highlights}</p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#121619] transition-colors hover:border-[#5D8210] hover:text-[#5D8210]"
                  >
                    <span>Read publication</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
