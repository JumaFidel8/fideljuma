import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, MessageSquare } from 'lucide-react';
import { PROFILE, SERVICE_AREAS } from '../data/portfolioData';

interface ContactPageProps {
  initialService?: string;
  onOpenCapabilityStatement: () => void;
}

const ENGAGEMENT_TYPES = [
  'Consulting Assignment',
  'Full-Time / Contract Role',
  'NGO / Donor Project Support',
  'Website & Digital Platform',
  'General Collaboration',
];

export function ContactPage({
  initialService,
  onOpenCapabilityStatement,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [serviceArea, setServiceArea] = useState(
    initialService || SERVICE_AREAS[0].title,
  );
  const [engagementType, setEngagementType] = useState(ENGAGEMENT_TYPES[0]);
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const composedMessage = [
    `Hello Fidel,`,
    ``,
    `My name is ${name || '[Your Name]'}${organisation ? ` (${organisation})` : ''}.`,
    `Service Area: ${serviceArea}`,
    `Engagement Type: ${engagementType}`,
    email ? `Reply Email: ${email}` : '',
    ``,
    `Project / Role Summary:`,
    brief || '[Briefly describe your challenge, scope, or opportunity]',
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    composedMessage,
  )}`;

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Enquiry: ${serviceArea} — ${organisation || name || 'Portfolio Contact'}`,
  )}&body=${encodeURIComponent(composedMessage)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16 space-y-12">
      {/* Header */}
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold tracking-wide text-[#A85E06]">
          07. Contact &amp; Project Enquiries
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#121619] sm:text-4xl">
          Discuss a project, operational role, or partnership.
        </h1>
        <p className="text-base leading-[1.7] text-[#3D444B]">
          Based in the Nairobi Metropolitan Area and available for local, regional, and
          international engagements. Prepare your brief below to send directly via email or
          WhatsApp, or use the direct contact details alongside.
        </p>
      </section>

      {/* Main Split Grid */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Interactive Enquiry Form */}
        <div className="lg:col-span-7 rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#121619]">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="e.g. Grace Wanjiku"
                  className="w-full rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#121619] placeholder:text-[#8A939E] focus:border-[#5D8210] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-org" className="block text-xs font-semibold text-[#121619]">
                  Organisation / Company
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organisation}
                  onChange={(e) => {
                    setOrganisation(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Optional"
                  className="w-full rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#121619] placeholder:text-[#8A939E] focus:border-[#5D8210] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#121619]">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="name@organisation.org"
                  className="w-full rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#121619] placeholder:text-[#8A939E] focus:border-[#5D8210] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-engagement" className="block text-xs font-semibold text-[#121619]">
                  Engagement Type
                </label>
                <select
                  id="contact-engagement"
                  value={engagementType}
                  onChange={(e) => {
                    setEngagementType(e.target.value);
                    setSubmitted(false);
                  }}
                  className="w-full rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#121619] focus:border-[#5D8210] focus:bg-white focus:outline-none"
                >
                  {ENGAGEMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-service" className="block text-xs font-semibold text-[#121619]">
                Primary Service Area
              </label>
              <select
                id="contact-service"
                value={serviceArea}
                onChange={(e) => {
                  setServiceArea(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#121619] focus:border-[#5D8210] focus:bg-white focus:outline-none"
              >
                {SERVICE_AREAS.map((area) => (
                  <option key={area.id} value={area.title}>
                    {area.index}. {area.title}
                  </option>
                ))}
                <option value="Multi-Disciplinary / General Enquiry">
                  Multi-Disciplinary / General Enquiry
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-brief" className="block text-xs font-semibold text-[#121619]">
                Challenge or Scope Summary *
              </label>
              <textarea
                id="contact-brief"
                required
                rows={4}
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Describe the operational challenge, target deliverables, or role requirements..."
                className="w-full rounded-md border border-[#CFD5C5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#121619] placeholder:text-[#8A939E] focus:border-[#5D8210] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#5D8210] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4C6B0C] cursor-pointer"
              >
                Prepare Enquiry Dispatch
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#CFD5C5] bg-white px-4 py-2.5 text-xs font-semibold text-[#121619] transition-colors hover:border-[#5D8210] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#5D8210]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied brief' : 'Copy brief text'}</span>
              </button>
            </div>
          </form>

          {/* Ready-to-Send Dispatch Box */}
          {submitted && (
            <div className="mt-6 rounded-lg border border-[#7BA623]/40 bg-[#EFF4E3] p-5 space-y-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#121619]">
                  Your enquiry brief is ready to send
                </p>
                <p className="text-xs leading-relaxed text-[#3D444B]">
                  Choose your preferred channel below to open a pre-filled message directly to
                  Fidel Odipo without retyping your details.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-md bg-[#5D8210] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C6B0C]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send via Email App</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#5D8210] bg-white px-4 py-2 text-xs font-semibold text-[#5D8210] hover:bg-[#FAFAF8]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Direct Channels & Capability Statement */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-[#E2E5DC] bg-white p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#121619]">
              Direct Contact Channels
            </h2>

            <div className="space-y-4 text-sm">
              <div className="border-b border-[#E2E5DC] pb-3.5">
                <p className="text-xs text-[#5F676F]">Email</p>
                <a
                  href={mailtoUrl}
                  className="mt-0.5 inline-flex items-center gap-2 font-semibold text-[#121619] hover:text-[#5D8210]"
                >
                  <Mail className="h-4 w-4 text-[#5D8210]" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              <div className="border-b border-[#E2E5DC] pb-3.5">
                <p className="text-xs text-[#5F676F]">WhatsApp &amp; Phone</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-2 font-semibold text-[#121619] tabular-nums hover:text-[#5D8210]"
                >
                  <MessageSquare className="h-4 w-4 text-[#5D8210]" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
              </div>

              <div className="border-b border-[#E2E5DC] pb-3.5">
                <p className="text-xs text-[#5F676F]">Professional Profiles</p>
                <div className="mt-1.5 flex flex-col gap-2">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#121619] hover:text-[#A85E06]"
                  >
                    <span>LinkedIn — Fidel Odipo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#5F676F]" />
                  </a>
                  <a
                    href={PROFILE.academiaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#121619] hover:text-[#A85E06]"
                  >
                    <span>Academia.edu — Published Papers</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#5F676F]" />
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs text-[#5F676F]">Location &amp; References</p>
                <p className="mt-0.5 text-sm font-medium text-[#121619]">
                  Nairobi Metropolitan Area, Kenya
                </p>
                <p className="mt-1 text-xs text-[#5F676F]">{PROFILE.referencesNote}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E5DC] bg-[#F3F5EE] p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#121619]">
              Two-Page Capability Statement
            </h2>
            <p className="text-sm leading-relaxed text-[#3D444B]">
              Need a concise summary for a procurement panel, NGO partner, or management review?
              Open or save the formatted capability profile separate from a full CV.
            </p>
            <button
              type="button"
              onClick={onOpenCapabilityStatement}
              className="inline-flex items-center gap-2 rounded-md bg-white border border-[#CFD5C5] px-4 py-2.5 text-xs font-semibold text-[#121619] transition-colors hover:border-[#5D8210] hover:text-[#5D8210] cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[#5D8210]" />
              <span>Open Capability Statement</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
