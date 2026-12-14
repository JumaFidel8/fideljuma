import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { ServiceExplorer } from '../components/ServiceExplorer';
import { ProjectMedia } from '../components/ProjectMedia';
import { Reveal } from '../components/Reveal';
import {
  EXPERIENCE_ITEMS,
  HOME_EVIDENCE_STRIP,
  PROFILE,
  PROJECTS,
  RESEARCH_PAPERS,
} from '../data/portfolioData';
import type { PageId } from '../types/portfolio';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectCaseStudy: (slug: string) => void;
  onEnquireService: (serviceTitle: string) => void;
  onOpenCapabilityStatement: () => void;
}

export function HomePage({
  onNavigate,
  onSelectCaseStudy,
  onEnquireService,
  onOpenCapabilityStatement,
}: HomePageProps) {
  const [portraitError, setPortraitError] = useState(false);

  const kilifisher = PROJECTS.find((p) => p.slug === 'kilifisher')!;
  const wkfn = PROJECTS.find((p) => p.slug === 'wkfn')!;
  const applausy = PROJECTS.find((p) => p.slug === 'applausy-operations')!;
  const kefsswa = PROJECTS.find((p) => p.slug === 'kefsswa-operations')!;

  return (
    <div className="divide-y divide-[#E2E5DC]">
      {/* 1. Split Editorial Hero + Evidence Strip */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Positioning & Clear Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
                {PROFILE.location}
              </p>

              <h1 className="font-display text-[clamp(2.2rem,3.8vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#121619]">
                Technology, operations and ideas that help organisations move forward.
              </h1>

              <p className="max-w-2xl text-base leading-[1.7] text-[#3D444B]">
                I work at the intersection of information technology, finance operations and business
                development. My experience spans IT support, systems administration, financial
                recordkeeping, statutory compliance, digital business operations and technical project
                documentation.
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-[#5F676F]">
                Whether improving an organisation’s IT environment, organising accounting and tax
                workflows, building a grounded digital platform, or preparing a funding proposal, I
                focus on turning operational challenges into practical, verifiable solutions.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#5D8210] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#4C6B0C] cursor-pointer"
                >
                  <span>Explore my work</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#CFD5C5] bg-white px-5 py-2.5 text-sm font-semibold text-[#121619] whitespace-nowrap shrink-0 transition-colors hover:border-[#5D8210] hover:text-[#5D8210] cursor-pointer"
                >
                  <span>Discuss a project</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCapabilityStatement}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#3D444B] whitespace-nowrap shrink-0 transition-colors hover:text-[#A85E06] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#5D8210]" />
                  <span>Capability Statement</span>
                </button>
              </div>

              <div className="border-t border-[#E2E5DC] pt-4 text-xs text-[#5F676F] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-semibold text-[#121619]">Fidel Odipo</span>
                <span aria-hidden="true" className="text-[#DE4D1E]">·</span>
                <span>BSc Computer Science (Pwani University)</span>
                <span aria-hidden="true" className="text-[#DE4D1E]">·</span>
                <span>CPA Part III Candidate (KASNEB)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] min-h-[360px]">
              {!portraitError ? (
                <img
                  src={PROFILE.portraitPath}
                  alt="Fidel Odipo portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-cover object-top lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-3xl font-bold text-[#5D8210]">FO</span>
                  <p className="mt-2 text-sm font-medium text-[#121619]">{PROFILE.name}</p>
                  <p className="mt-1 text-xs text-[#5F676F]">Nairobi Metropolitan Area, Kenya</p>
                </div>
              )}
            </div>
            <p className="mt-2.5 text-xs text-[#5F676F]">
              Fidel Odipo — Independent ICT, Finance Operations &amp; Project Development
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Evidence Strip */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-[#E2E5DC] bg-[#E2E5DC] sm:grid-cols-2 lg:grid-cols-4">
          {HOME_EVIDENCE_STRIP.map((item) => (
            <div key={item.label} className="bg-white p-6 space-y-1.5">
              <p className="font-display text-2xl font-bold tracking-tight text-[#5D8210] tabular-nums">
                {item.metric}
              </p>
              <p className="text-sm font-semibold text-[#121619]">{item.label}</p>
              <p className="text-xs leading-relaxed text-[#5F676F]">{item.context}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Service Explorer */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
              Capabilities &amp; Service Scope
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619] sm:text-3xl">
              Five integrated practice areas
            </h2>
            <p className="text-sm leading-relaxed text-[#3D444B]">
              Explore what clients, employers, and development partners can engage me for—with
              clear separation between independent services and collaborative partner work.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5D8210] whitespace-nowrap shrink-0 hover:underline cursor-pointer"
          >
            <span>Full services &amp; attribution</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <ServiceExplorer onEnquireService={onEnquireService} compact />
      </section>

      {/* 3. Flagship Case Studies & Research Prominence */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
              Selected Work &amp; Evidence
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619] sm:text-3xl">
              Case studies &amp; research depth
            </h2>
            <p className="text-sm leading-relaxed text-[#3D444B]">
              Practical engineering, institutional documentation, and live digital platforms—led by
              the Kilifisher fisheries system and Western Kenya Foresters Network.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5D8210] whitespace-nowrap shrink-0 hover:underline cursor-pointer"
          >
            <span>All projects &amp; websites</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Two Priority Flagships */}
        <div className="grid gap-6 lg:grid-cols-2">
          {[kilifisher, wkfn].map((project, index) => (
            <Reveal key={project.slug} className="h-full" delayMs={index * 90}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#E2E5DC] bg-white p-7 transition-colors hover:border-[#7BA623]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F676F]">
                    <span className="font-semibold text-[#5D8210]">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.yearOrPeriod}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-[#C9760E]">
                    {project.title}
                  </h3>

                  <ProjectMedia
                    imagePath={project.imagePath}
                    imageAlt={project.imageAlt}
                    projectTitle={project.title}
                  />

                  <p className="text-sm leading-relaxed text-[#3D444B]">{project.summary}</p>

                  <div className="border-t border-[#E2E5DC] pt-4 text-xs text-[#5F676F] space-y-1">
                    <p>
                      <span className="font-semibold text-[#121619]">Role: </span>
                      {project.roleAttribution}
                    </p>
                    <p>{project.tags.join(' · ')}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(project.slug)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#5D8210] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#121619] hover:text-[#A85E06]"
                    >
                      <span>{project.liveLabel ?? 'Visit link'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Supporting Operational Case Studies + Kilifisher Research Highlight */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[applausy, kefsswa].map((project, index) => (
            <Reveal key={project.slug} className="h-full" delayMs={index * 75}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#E2E5DC] bg-white p-6">
                <div className="space-y-3">
                  <p className="text-xs text-[#5F676F]">
                    {project.sector} · {project.yearOrPeriod}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#C9760E]">
                    {project.title}
                  </h3>
                  <ProjectMedia
                    imagePath={project.imagePath}
                    imageAlt={project.imageAlt}
                    projectTitle={project.title}
                  />
                  <p className="text-sm leading-relaxed text-[#3D444B]">{project.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2E5DC]">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(project.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D8210] hover:underline cursor-pointer"
                  >
                    <span>View operational scope</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Research Series Summary Card */}
          <article className="flex flex-col justify-between rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] p-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#A85E06]">
                Kilifisher Research Series · {RESEARCH_PAPERS.length} Papers
              </p>
              <h3 className="font-display text-lg font-semibold text-[#121619]">
                Published Research on Sustainable Fisheries ICT
              </h3>
              <ProjectMedia
                imagePath={kilifisher.imagePath}
                imageAlt={kilifisher.imageAlt}
                projectTitle="Kilifisher research series"
              />
              <p className="text-sm leading-relaxed text-[#3D444B]">
                Three companion papers examining mobile system architecture, livelihood impact, and
                data-driven governance in Kilifi County, Kenya.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#D6DCCB] flex items-center justify-between gap-2">
              <a
                href={PROFILE.academiaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#121619] hover:text-[#5D8210]"
              >
                <span>Academia.edu profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-xs font-semibold text-[#5D8210] hover:underline cursor-pointer"
              >
                Read papers
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Recent Experience Snapshot */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
              Practical Track Record
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619] sm:text-3xl">
              Current operational roles
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5D8210] whitespace-nowrap shrink-0 hover:underline cursor-pointer"
          >
            <span>Full experience &amp; education</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-[#E2E5DC] rounded-xl border border-[#E2E5DC] bg-white">
          {EXPERIENCE_ITEMS.slice(0, 3).map((item) => (
            <div
              key={`${item.organisation}-${item.role}`}
              className="grid gap-4 p-6 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <p className="text-xs font-semibold text-[#5D8210] tabular-nums">{item.period}</p>
                <p className="text-sm font-semibold text-[#121619]">{item.organisation}</p>
                <p className="text-xs text-[#5F676F]">
                  {item.employmentType} · {item.location}
                </p>
              </div>
              <div className="md:col-span-8 space-y-2">
                <h3 className="font-display text-base font-semibold text-[#121619]">
                  {item.role}
                </h3>
                <p className="text-sm leading-relaxed text-[#3D444B]">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
