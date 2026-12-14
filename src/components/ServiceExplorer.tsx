import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_AREAS } from '../data/portfolioData';

interface ServiceExplorerProps {
  onEnquireService: (serviceTitle: string) => void;
  compact?: boolean;
}

export function ServiceExplorer({ onEnquireService, compact = false }: ServiceExplorerProps) {
  const [activeId, setActiveId] = useState<string>(SERVICE_AREAS[0].id);
  const activeService = SERVICE_AREAS.find((s) => s.id === activeId) ?? SERVICE_AREAS[0];

  return (
    <div className="rounded-xl border border-[#E2E5DC] bg-white">
      {/* Interactive Segmented Selector Bar */}
      <div className="border-b border-[#E2E5DC] bg-[#F3F5EE] p-2">
        <div
          role="tablist"
          aria-label="Service areas"
          className="flex flex-wrap gap-1.5"
        >
          {SERVICE_AREAS.map((area) => {
            const isSelected = area.id === activeService.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(area.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#5D8210] text-white'
                    : 'bg-transparent text-[#3D444B] hover:bg-white hover:text-[#121619]'
                }`}
              >
                <span className="font-mono tabular-nums opacity-80">{area.index}</span>
                <span>{area.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Service Detail Panel */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F676F]">
              <span className="font-mono tabular-nums font-semibold text-[#A85E06]">
                Service Area {activeService.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeService.providerScope}</span>
            </div>

            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#121619]">
              {activeService.title}
            </h3>

            <p className="text-base leading-relaxed text-[#3D444B]">
              {activeService.summary}
            </p>

            <div className="pt-2">
              <h4 className="text-xs font-semibold tracking-wide text-[#5F676F] mb-3">
                Core Capabilities
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {activeService.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-[#121619]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5D8210]" />
                    <span className="leading-snug">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t border-[#E2E5DC] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#A85E06] mb-3">
                  Possible Deliverables
                </h4>
                <ul className="space-y-2">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#E2E5DC]/80 pb-2 text-sm text-[#3D444B] last:border-b-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {!compact && (
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#5F676F] mb-2">
                    Tools &amp; Grounding Evidence
                  </h4>
                  <p className="text-xs leading-relaxed text-[#3D444B]">
                    {activeService.toolsAndEvidence.join(' · ')}
                  </p>
                </div>
              )}

              <div className="rounded-lg bg-[#F3F5EE] p-4">
                <p className="text-xs font-semibold text-[#121619]">Responsible Provider</p>
                <p className="mt-1 text-xs leading-relaxed text-[#3D444B]">
                  {activeService.providerNote}
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onEnquireService(activeService.title)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#5D8210] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
              >
                <span>Enquire about {activeService.shortTitle}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
