import { ArrowUpRight, Check } from 'lucide-react';
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';

export function ExperiencePage() {
  const professionalRoles = EXPERIENCE_ITEMS.filter((e) => e.category === 'professional');
  const communityRoles = EXPERIENCE_ITEMS.filter((e) => e.category === 'community');

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16 space-y-16">
      {/* Header */}
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-[#E2E5DC] pb-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            05. Experience &amp; Background
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
            Grounded operational experience in IT support, accounting, and community coordination.
          </h1>
          <p className="text-base leading-[1.7] text-[#3D444B]">
            A transparent timeline of my active operational roles, internship progression, retail
            technology exposure, and five years of community emergency and hospitality service.
          </p>
        </div>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-white px-4 py-2.5 text-xs font-semibold text-[#121619] whitespace-nowrap shrink-0 hover:border-[#5D8210] hover:text-[#5D8210]"
        >
          <span>View LinkedIn profile</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </section>

      {/* Professional Experience */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
          Professional &amp; Operational Roles
        </h2>

        <div className="divide-y divide-[#E2E5DC] rounded-xl border border-[#E2E5DC] bg-white">
          {professionalRoles.map((item) => (
            <article
              key={`${item.organisation}-${item.role}`}
              className="grid gap-6 p-6 sm:p-8 md:grid-cols-12"
            >
              <div className="md:col-span-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#5D8210] tabular-nums">{item.period}</p>
                <h3 className="font-display text-lg font-bold text-[#C9760E]">
                  {item.organisation}
                </h3>
                <p className="text-xs text-[#5F676F]">
                  {item.employmentType} · {item.location}
                </p>
              </div>

              <div className="md:col-span-8 space-y-4">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#121619]">
                    {item.role}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3D444B]">{item.summary}</p>
                </div>

                <ul className="space-y-2">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#121619]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5D8210]" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Community Engagement */}
      <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            Civic &amp; Community Service
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
            Volunteering &amp; Field Coordination
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {communityRoles.map((item) => (
            <article
              key={`${item.organisation}-${item.role}`}
              className="rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-4"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#5D8210] tabular-nums">{item.period}</p>
                <h3 className="font-display text-lg font-bold text-[#C9760E]">
                  {item.organisation}
                </h3>
                <p className="text-xs text-[#5F676F]">
                  {item.role} · {item.location}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#3D444B]">{item.summary}</p>
              <ul className="space-y-2 pt-1">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#121619]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5D8210]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
          Education &amp; Professional Qualifications
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {EDUCATION_ITEMS.map((ed) => (
            <div key={ed.qualification} className="rounded-xl border border-[#E2E5DC] bg-white p-6 space-y-2">
              <p className="text-xs font-semibold text-[#5D8210] tabular-nums">{ed.period}</p>
              <h3 className="font-display text-base font-semibold text-[#121619]">
                {ed.qualification}
              </h3>
              <p className="text-xs font-medium text-[#A85E06]">{ed.institution}</p>
              <p className="text-sm leading-relaxed text-[#3D444B] pt-1">{ed.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
