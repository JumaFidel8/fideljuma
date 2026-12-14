import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EDUCATION_ITEMS, PROFILE, SERVICE_AREAS, SKILL_GROUPS } from '../data/portfolioData';

interface CapabilityStatementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CapabilityStatementModal({ isOpen, onClose }: CapabilityStatementModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadText = () => {
    const content = [
      `${PROFILE.name.toUpperCase()} — PROFESSIONAL CAPABILITY STATEMENT`,
      `${PROFILE.positioning}`,
      `Location: ${PROFILE.location}`,
      `Email: ${PROFILE.email} | Phone/WhatsApp: ${PROFILE.phoneDisplay}`,
      `LinkedIn: ${PROFILE.linkedinUrl}`,
      `Academia.edu: ${PROFILE.academiaUrl}`,
      '',
      '1. OVERVIEW',
      'Multidisciplinary ICT, Finance Operations, and Project Development professional combining a BSc in Computer Science (Pwani University) with KASNEB CPA Part III training. Focused on practical IT infrastructure support, statutory tax and accounting compliance, technical grant documentation, and digital platforms.',
      '',
      '2. CORE CAPABILITY AREAS',
      ...SERVICE_AREAS.map(
        (s) =>
          `${s.index}. ${s.title} (${s.providerScope})\n   ${s.summary}\n   Deliverables: ${s.deliverables.join('; ')}`,
      ),
      '',
      '3. VERIFIED EVIDENCE & SELECTED PROJECTS',
      '- Kenya Forest Service Staff Welfare Association (KEFSSWA): Primary IT contact for 30+ daily users alongside cash transaction processing, consumable inventory tracking, and digital recordkeeping.',
      '- Applausy HR Consultancy: ICT & Finance Operations Lead managing hardware/software support, SaaS licensing, IT budgets, vendor coordination, eTIMS invoicing, and KRA iTax statutory filings.',
      '- Kilifisher Fisheries System: Offline-first Flutter/Dart + SQLite mobile platform evaluated across 91 test cases (96.7% pass rate), supported by 3 published Academia.edu research papers.',
      '- Western Kenya Foresters Network (WKFN): Institutional website, donor mobilisation positioning, and finance & administration policy documentation.',
      '',
      '4. ACADEMIC & PROFESSIONAL CREDENTIALS',
      ...EDUCATION_ITEMS.map((e) => `- ${e.qualification} — ${e.institution} (${e.period})`),
      '',
      `References: ${PROFILE.referencesNote}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Fidel_Odipo_Capability_Statement.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="capability-statement-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#121619]/60 p-4 sm:p-6 lg:p-10"
    >
      <div className="print-only-sheet relative w-full max-w-4xl rounded-xl border border-[#E2E5DC] bg-white shadow-xl">
        {/* Toolbar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E5DC] bg-[#F3F5EE] px-6 py-4 rounded-t-xl">
          <div>
            <p className="text-xs font-medium text-[#A85E06]">
              Concise 2-Page Capability Statement · Public Profile
            </p>
            <h2 id="capability-statement-title" className="font-display text-base font-semibold text-[#121619]">
              {PROFILE.name} — Capability Profile
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-white px-3.5 py-2 text-xs font-semibold text-[#121619] transition-colors hover:border-[#5D8210] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Summary</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#5D8210] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close capability statement"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E5DC] bg-white text-[#3D444B] hover:text-[#121619] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable 2-Page Document Body */}
        <div className="space-y-8 p-6 sm:p-10 text-[#121619]">
          {/* Page 1 Header */}
          <div className="border-b border-[#E2E5DC] pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
                  Capability Statement
                </p>
                <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#121619]">
                  {PROFILE.name}
                </h1>
                <p className="mt-1.5 text-sm font-medium text-[#3D444B]">
                  {PROFILE.positioning}
                </p>
              </div>
              <div className="text-xs text-[#3D444B] sm:text-right space-y-0.5">
                <p>Nairobi Metropolitan Area, Kenya</p>
                <p>{PROFILE.email}</p>
                <p className="tabular-nums">{PROFILE.phoneDisplay}</p>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <section className="space-y-2">
            <h3 className="text-xs font-semibold tracking-wide text-[#5D8210]">
              Professional Positioning
            </h3>
            <p className="text-sm leading-relaxed text-[#3D444B]">
              I work at the intersection of information technology, finance operations, and business
              development—helping SMEs, NGOs, and community institutions strengthen systems,
              maintain statutory and financial accuracy, and structure credible funding and project
              documentation. Grounded in a BSc in Computer Science (Pwani University) and CPA Part
              III (KASNEB) training, I deliver practical operational solutions for local, regional,
              and international engagements.
            </p>
          </section>

          {/* Five Practice Areas */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#5D8210]">
              Core Practice Areas &amp; Service Boundaries
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {SERVICE_AREAS.map((area) => (
                <div key={area.id} className="rounded-lg border border-[#E2E5DC] p-4 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold text-[#121619]">
                      <span className="text-[#A85E06]">{area.index}.</span> {area.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-[#3D444B]">{area.summary}</p>
                  <p className="text-[11px] text-[#5F676F]">
                    Scope: {area.providerScope}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Page 2 Evidence & Credentials */}
          <section className="space-y-4 border-t border-[#E2E5DC] pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-[#5D8210]">
              Demonstrated Evidence &amp; Operational Track Record
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 text-xs leading-relaxed text-[#3D444B]">
              <div className="space-y-1.5">
                <p className="font-semibold text-[#121619]">
                  Kenya Forest Service Staff Welfare Association (Oct 2025 – Present)
                </p>
                <p>
                  Assistant Accountant &amp; IT Support Personnel following an 8-month internship.
                  Primary IT contact for 30+ daily users alongside cash transaction processing,
                  inventory tracking, and digital recordkeeping.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold text-[#121619]">
                  Applausy HR Consultancy (Feb 2025 – Present)
                </p>
                <p>
                  Part-time ICT &amp; Finance Operations Lead: hardware/software support, SaaS
                  licensing, IT budgeting, vendor coordination, eTIMS invoicing, accounts receivable,
                  and KRA iTax statutory returns.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold text-[#121619]">
                  Kilifisher System &amp; Research Series
                </p>
                <p>
                  Offline-first Flutter, Dart &amp; SQLite fisheries management app tested across 91
                  test cases (96.7% pass rate), accompanied by three published papers on Academia.edu.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold text-[#121619]">
                  Organisational Platforms &amp; Documentation
                </p>
                <p>
                  Digital platforms and institutional documentation for WKFN, Turn About Kenya, GESI,
                  Faith Walking Ministries, Opya Comp Tech Hub, SUVella Drinks, Prestige Properties,
                  and Weynz Lavie.
                </p>
              </div>
            </div>
          </section>

          {/* Technical & Academic Summary */}
          <section className="grid gap-6 border-t border-[#E2E5DC] pt-6 sm:grid-cols-2">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#5D8210]">
                Education &amp; Qualifications
              </h3>
              <ul className="space-y-2 text-xs text-[#3D444B]">
                {EDUCATION_ITEMS.slice(0, 2).map((ed) => (
                  <li key={ed.qualification}>
                    <p className="font-semibold text-[#121619]">{ed.qualification}</p>
                    <p>{ed.institution} · {ed.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#5D8210]">
                Technical &amp; Accounting Systems
              </h3>
              <ul className="space-y-1.5 text-xs text-[#3D444B]">
                {SKILL_GROUPS.map((group) => (
                  <li key={group.title}>
                    <span className="font-semibold text-[#121619]">{group.title}: </span>
                    <span>{group.items.join(', ')}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="border-t border-[#E2E5DC] pt-4 text-xs text-[#5F676F] flex flex-wrap items-center justify-between gap-2">
            <span>{PROFILE.referencesNote}</span>
            <span>Portfolio &amp; publications: LinkedIn &amp; Academia.edu (Fidel Odipo)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
