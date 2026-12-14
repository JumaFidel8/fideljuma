import { ArrowUpRight, FileText, Mail, MessageSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { PageId } from '../types/portfolio';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenCapabilityStatement: () => void;
}

const FOOTER_PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: '01. Home' },
  { id: 'about', label: '02. About' },
  { id: 'services', label: '03. Services' },
  { id: 'projects', label: '04. Projects' },
  { id: 'experience', label: '05. Experience' },
  { id: 'insights', label: '06. Insights' },
  { id: 'contact', label: '07. Contact' },
];

export function Footer({ onNavigate, onOpenCapabilityStatement }: FooterProps) {
  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fidel, I reviewed your portfolio and would like to discuss a professional engagement.',
  )}`;

  return (
    <footer className="no-print border-t border-[#E2E5DC] bg-[#F3F5EE]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <p className="font-display text-lg font-bold tracking-tight text-[#121619]">
              {PROFILE.name}
            </p>
            <p className="text-sm leading-relaxed text-[#3D444B] max-w-md">
              {PROFILE.positioning}
            </p>
            <p className="text-xs text-[#5F676F]">{PROFILE.location}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenCapabilityStatement}
                className="inline-flex items-center gap-2 rounded-md border border-[#CFD5C5] bg-white px-4 py-2 text-xs font-semibold text-[#121619] transition-colors hover:border-[#5D8210] hover:text-[#5D8210] cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[#5D8210]" />
                <span>View 2-Page Capability Statement</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
              Navigation
            </h2>
            <ul className="space-y-2">
              {FOOTER_PAGES.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#/${item.id === 'home' ? '' : item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-sm text-[#3D444B] transition-colors hover:text-[#5D8210]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#A85E06]">
              Direct Channels &amp; Profiles
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-[#3D444B] transition-colors hover:text-[#5D8210]"
                >
                  <Mail className="h-4 w-4 text-[#5D8210]" />
                  <span>{PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#3D444B] transition-colors hover:text-[#5D8210]"
                >
                  <MessageSquare className="h-4 w-4 text-[#5D8210]" />
                  <span>WhatsApp · {PROFILE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#3D444B] transition-colors hover:text-[#5D8210]"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A85E06]" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.academiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#3D444B] transition-colors hover:text-[#5D8210]"
                >
                  <span>Academia.edu Publications</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A85E06]" />
                </a>
              </li>
            </ul>
            <p className="pt-2 text-xs text-[#5F676F]">{PROFILE.referencesNote}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E2E5DC] pt-6 text-xs text-[#5F676F] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Nairobi Metropolitan Area, Kenya.</p>
          <p>BSc Computer Science · CPA Part III Candidate (KASNEB)</p>
        </div>
      </div>
    </footer>
  );
}
