import { ArrowRight, Check } from 'lucide-react';
import { ServiceExplorer } from '../components/ServiceExplorer';
import { DELIVERY_ATTRIBUTION_MATRIX, SERVICE_AREAS } from '../data/portfolioData';

interface ServicesPageProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesPage({ onEnquireService }: ServicesPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16 space-y-16">
      {/* Header */}
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
          03. Services &amp; Engagement Scope
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
          Practical support across ICT, finance compliance, grant documentation, and digital systems.
        </h1>
        <p className="text-base leading-[1.7] text-[#3D444B]">
          Every engagement is structured around concrete operational needs—whether establishing
          dependable end-user IT support, cleaning up eTIMS and statutory compliance, drafting
          donor-ready proposals, or building an organisational web presence.
        </p>
      </section>

      {/* Interactive Explorer */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#121619]">
          Interactive Service Explorer
        </h2>
        <ServiceExplorer onEnquireService={onEnquireService} />
      </section>

      {/* Complete 5-Area Directory */}
      <section className="space-y-6 border-t border-[#E2E5DC] pt-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            Detailed Service Directory
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
            All five practice areas at a glance
          </h2>
        </div>

        <div className="space-y-6">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#5F676F]">
                    <span className="font-mono font-semibold text-[#A85E06] tabular-nums">
                      {area.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{area.providerScope}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#121619]">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3D444B]">{area.summary}</p>
                  <p className="text-xs leading-relaxed text-[#5F676F] pt-1">
                    {area.providerNote}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => onEnquireService(area.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D8210] hover:underline cursor-pointer"
                    >
                      <span>Enquire about {area.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2 border-t border-[#E2E5DC] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold tracking-wide text-[#5F676F]">
                      Scope of Work
                    </h4>
                    <ul className="space-y-2">
                      {area.capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#121619]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5D8210]" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold tracking-wide text-[#A85E06]">
                      Typical Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {area.deliverables.map((del) => (
                        <li
                          key={del}
                          className="border-b border-[#E2E5DC]/80 pb-2 text-sm text-[#3D444B] last:border-b-0 last:pb-0"
                        >
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Transparent Provider Attribution Table */}
      <section className="space-y-5 border-t border-[#E2E5DC] pt-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
            Clarity of Responsibility
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#121619]">
            Independent delivery vs. partner mandates
          </h2>
          <p className="text-sm leading-relaxed text-[#3D444B]">
            Clients deserve complete clarity on who is delivering each service. Services below are
            clearly separated between my independent practice and engagements coordinated with
            Applausy HR Consultancy or partner contributors.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E5DC] bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E5DC] bg-[#F3F5EE] text-xs font-semibold text-[#3D444B]">
                <th className="px-5 py-3.5">Service Area</th>
                <th className="px-5 py-3.5">Responsible Provider</th>
                <th className="px-5 py-3.5">Scope Boundary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5DC] text-sm">
              {DELIVERY_ATTRIBUTION_MATRIX.map((row) => (
                <tr key={row.area}>
                  <td className="px-5 py-4 font-semibold text-[#121619] align-top">{row.area}</td>
                  <td className="px-5 py-4 font-semibold text-[#5D8210] align-top whitespace-nowrap">
                    {row.deliveredBy}
                  </td>
                  <td className="px-5 py-4 text-[#3D444B] align-top leading-relaxed">
                    {row.scopeNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
