import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { EDUCATION_ITEMS, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import type { PageId } from '../types/portfolio';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenCapabilityStatement: () => void;
}

export function AboutPage({ onNavigate, onOpenCapabilityStatement }: AboutPageProps) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16 space-y-16">
      {/* Header & Narrative */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            02. About Fidel Odipo
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
            Bridging technical systems, financial accountability, and clear documentation.
          </h1>
          <div className="space-y-4 text-base leading-[1.7] text-[#3D444B]">
            <p>
              Organisations rarely fail because they lack ideas; they stall when their technology
              environment, financial records, and written proposals operate out of sync. With a BSc
              in Computer Science from Pwani University and ongoing Certified Public Accountant (CPA
              Part III, KASNEB) qualification, I work across those boundaries every day.
            </p>
            <p>
              In practice, that means supporting 30+ daily staff users on workstations and networks,
              maintaining cash, M-Pesa, and bank reconciliations, administering KRA iTax and eTIMS
              compliance, building practical web and offline-first mobile tools, and authoring
              structured concept notes and research outputs.
            </p>
            <p>
              Rather than claiming inflated titles outside my track record, I focus on transparent,
              dependable execution—clearly distinguishing work I deliver independently from services
              coordinated with partner organisations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenCapabilityStatement}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#5D8210] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>View Capability Statement</span>
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-white px-4 py-2.5 text-sm font-semibold text-[#121619] transition-colors hover:border-[#5D8210] hover:text-[#5D8210]"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#5D8210] hover:underline cursor-pointer"
            >
              <span>Start an enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Portrait & Quick Profile Facts */}
        <div className="lg:col-span-5 space-y-5">
          <div className="overflow-hidden rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] aspect-[4/5]">
            {!portraitError ? (
              <img
                src={PROFILE.portraitPath}
                alt="Fidel Odipo portrait"
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center">
                <span className="font-display text-3xl font-bold text-[#5D8210]">FO</span>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#E2E5DC] bg-white p-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-[#E2E5DC] pb-2.5">
              <span className="text-[#5F676F]">Base</span>
              <span className="font-medium text-[#121619] text-right">
                Nairobi Metropolitan Area, Kenya
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E2E5DC] pb-2.5">
              <span className="text-[#5F676F]">Availability</span>
              <span className="font-medium text-[#121619] text-right">
                Local, regional &amp; international
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E2E5DC] pb-2.5">
              <span className="text-[#5F676F]">Languages</span>
              <span className="font-medium text-[#121619] text-right">
                English (Advanced) · Swahili (Native)
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5F676F]">References</span>
              <span className="font-medium text-[#121619] text-right">Available upon request</span>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Credentials */}
      <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            Academic &amp; Professional Foundation
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {EDUCATION_ITEMS.map((item) => (
            <div
              key={item.qualification}
              className="rounded-xl border border-[#E2E5DC] bg-white p-6 space-y-2.5"
            >
              <p className="text-xs font-semibold text-[#5D8210] tabular-nums">{item.period}</p>
              <h3 className="font-display text-base font-semibold text-[#C9760E]">
                {item.qualification}
              </h3>
              <p className="text-xs font-medium text-[#5F676F]">{item.institution}</p>
              <p className="pt-1 text-sm leading-relaxed text-[#3D444B]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical & Operational Capabilities Matrix */}
      <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            Practical Toolkit
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
            Systems, Software &amp; Compliance Stack
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-[#E2E5DC] bg-white p-6 space-y-4"
            >
              <h3 className="font-display text-base font-semibold text-[#121619]">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="border-b border-[#E2E5DC]/70 pb-2 text-sm text-[#3D444B] last:border-b-0 last:pb-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
