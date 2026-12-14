import type {
  EducationItem,
  ExperienceItem,
  InsightArticle,
  ProjectItem,
  ResearchPaper,
  ServiceArea,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Fidel Odipo',
  fullName: 'Fidel Juma Odipo',
  positioning:
    'ICT & Digital Solutions · Finance Operations · Technical Grant Writing & Business Support',
  location: 'Nairobi Metropolitan Area, Kenya · Available for local, regional and international engagements',
  email: 'jumafidel8@gmail.com',
  phoneDisplay: '+254 741 272 435',
  whatsappNumber: '254741272435',
  linkedinUrl: 'https://www.linkedin.com/in/fidel-odipo-923263322/',
  academiaUrl: 'https://puac.academia.edu/FidelOdipo',
  portraitPath: '/assets/aistudio/image_03722522.png',
  referencesNote: 'Professional references available upon request.',
};

export const HOME_EVIDENCE_STRIP = [
  {
    metric: '30+',
    label: 'Daily End-Users Supported',
    context: 'Primary IT helpdesk and accounting operations at KEFSSWA',
  },
  {
    metric: '96.7%',
    label: 'Evaluation Pass Rate',
    context: '91 structured test cases executed on the Kilifisher offline-first system',
  },
  {
    metric: '5',
    label: 'Core Practice Areas',
    context: 'ICT infrastructure, finance compliance, grants, digital platforms and business support',
  },
  {
    metric: '1,000+',
    label: 'Community Members Assisted',
    context: 'Five years of field emergency coordination with Kenya Red Cross Pwani Chapter',
  },
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'ict-infrastructure',
    index: '01',
    title: 'ICT Support & Infrastructure',
    shortTitle: 'ICT & Infrastructure',
    summary:
      'Day-to-day technical support, hardware deployment, network troubleshooting, and structured software administration that keep staff productive and business operations dependable.',
    providerScope: 'Independent Delivery',
    providerNote:
      'Delivered directly by Fidel Odipo for SMEs, associations, offices, and remote operational teams.',
    capabilities: [
      'End-user and helpdesk support (primary point of contact for 30+ daily users)',
      'Hardware deployment, peripheral setup, and fault diagnostics',
      'Windows (desktop & server) and Linux (Ubuntu / CLI) environments',
      'TCP/IP, LAN/WAN, DNS, and DHCP configuration and basic troubleshooting',
      'User account administration, ticket escalation, and IT asset lifecycle tracking',
      'SaaS licensing oversight, IT budgeting, and third-party vendor coordination',
    ],
    deliverables: [
      'IT support audit & infrastructure baseline documentation',
      'Software licence & IT asset register',
      'Helpdesk escalation workflow & user onboarding checklist',
      'Ongoing remote or on-site ICT operations support',
    ],
    toolsAndEvidence: [
      'Windows & Ubuntu Linux',
      'LAN/WAN · DNS · DHCP · TCP/IP',
      'Active Directory (Academic) & Asset Tracking',
      'Primary IT contact at KEFSSWA & Applausy HR Consultancy',
    ],
  },
  {
    id: 'finance-compliance',
    index: '02',
    title: 'Finance Operations & Compliance',
    shortTitle: 'Finance & Compliance',
    summary:
      'Disciplined bookkeeping, reconciliations, digital invoicing, and statutory compliance grounded in KASNEB CPA Part III training and daily accounting operations.',
    providerScope: 'Independent Delivery',
    providerNote:
      'Operational finance, reconciliations, and compliance administration delivered directly or in coordination with an organisation’s leadership.',
    capabilities: [
      'Accounts payable, accounts receivable, and structured debt follow-up',
      'Bank, petty cash, and M-Pesa reconciliations with clean audit trails',
      'Payroll processing, cash transaction handling, and cash-flow tracking',
      'eTIMS registration, client onboarding, and compliant eTIMS invoicing',
      'KRA iTax administration and statutory obligation management',
      'Statutory filings: VAT, PAYE, NSSF, SHIF, WHT, TOT, Income Tax, and related levies',
    ],
    deliverables: [
      'Monthly bank, cash, and M-Pesa reconciliation packs',
      'eTIMS onboarding & invoicing workflow setup',
      'Statutory compliance calendar & filing tracker',
      'Structured accounts receivable ageing & follow-up schedule',
    ],
    toolsAndEvidence: [
      'QuickBooks · Odoo · Zoho · Wakili',
      'KRA iTax & eTIMS',
      'Advanced Microsoft Excel',
      'CPA Part III Candidate (KASNEB)',
    ],
  },
  {
    id: 'grant-writing-projects',
    index: '03',
    title: 'Technical Grant Writing & Project Development',
    shortTitle: 'Grant Writing & Projects',
    summary:
      'Clear, evidence-backed concept notes, funding proposals, institutional profiles, and operational policies designed for NGOs, research initiatives, and community networks.',
    providerScope: 'Independent Delivery',
    providerNote:
      'Research, technical narrative drafting, budgeting, and institutional documentation authored directly by Fidel Odipo.',
    capabilities: [
      'Grant proposals and donor-ready concept notes',
      'Research and innovation proposals grounded in field evidence',
      'Project design, logical frameworks, and implementation documentation',
      'Donor-facing organisational profiles and partnership briefs',
      'Project budgets, cost breakdowns, and funding documentation',
      'ICT, digital transformation, and community development project narratives',
    ],
    deliverables: [
      'Structured concept note or full grant proposal dossier',
      'Donor-ready organisational profile & governance summary',
      'Line-item project budget & activity timeline',
      'Finance & administration policy baseline for institutional readiness',
    ],
    toolsAndEvidence: [
      '3 published research papers on Academia.edu',
      'WKFN donor mobilisation & policy documentation',
      'CPA financial budgeting & BSc CS technical architecture depth',
    ],
  },
  {
    id: 'digital-business-solutions',
    index: '04',
    title: 'Digital Business Solutions',
    shortTitle: 'Digital Business Solutions',
    summary:
      'Practical websites, offline-capable tools, and digital record systems that help businesses and organisations present clearly online and replace fragile paper workflows.',
    providerScope: 'Independent & Partner Delivery',
    providerNote:
      'Websites and mobile/data tools designed and built independently by Fidel Odipo, or coordinated alongside partner contributors where noted.',
    capabilities: [
      'Business websites and institutional online presence',
      'Digital records, SQL databases, and information management workflows',
      'Business process digitisation and consumable inventory tracking',
      'Website content structuring and organisational profile writing',
      'Technology adoption guidance and staff handover training',
    ],
    deliverables: [
      'Responsive, fast-loading organisational or business website',
      'Offline-capable or structured database prototype (Flutter / SQL)',
      'Digital recordkeeping templates & content structure',
      'Post-launch handover notes & admin orientation',
    ],
    toolsAndEvidence: [
      'HTML/CSS · JavaScript · PHP · WordPress',
      'Flutter / Dart · SQLite · SQL · Supabase · Python · Git',
      '8+ live web platforms & Kilifisher offline mobile system',
    ],
  },
  {
    id: 'business-professional-support',
    index: '05',
    title: 'Business & Professional Support',
    shortTitle: 'Professional Support',
    summary:
      'Executive support, structured business documentation, career positioning materials, and stakeholder coordination that help leaders and teams communicate clearly.',
    providerScope: 'Independent & Partner Delivery',
    providerNote:
      'Personal documentation and executive support delivered by Fidel Odipo; formal HR consultancy mandates are clearly distinguished and coordinated with Applausy HR Consultancy.',
    capabilities: [
      'CV structuring and LinkedIn profile optimisation for clarity and evidence',
      'Capability statements, company profiles, and tender-ready documentation',
      'C-suite and executive technical & administrative support',
      'HR administrative support through appropriate partner engagements',
      'Multi-stakeholder event coordination, reporting, and operational minutes',
    ],
    deliverables: [
      'Two-page executive or organisational capability statement',
      'Restructured CV & aligned LinkedIn positioning guide',
      'Stakeholder communication & onboarding documentation',
    ],
    toolsAndEvidence: [
      'Executive support at Applausy HR Consultancy',
      'Multi-stakeholder coordination with SHOFCO & Red Cross',
      'Clear separation between personal advisory and partner HR services',
    ],
  },
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    index: '01',
    publicationType: 'System Design & Implementation',
    title:
      'Design and Implementation of an ICT-Based Fishermen Management System for Sustainable Fisheries in Kilifi County, Kenya',
    focus:
      'Offline-first mobile architecture using Flutter, Dart, and SQLite with GPS tracking, catch reporting, administrative dashboards, and structured system evaluation.',
    highlights: '91 test cases executed · 96.7% pass rate · verified offline operation',
    url: 'https://www.academia.edu/165984727/Design_and_Implementation_of_an_ICT_Based_Fishermen_Management_System_for_Sustainable_Fisheries_in_Kilifi_County_Kenya',
  },
  {
    index: '02',
    publicationType: 'Economic & Livelihood Outcomes',
    title:
      'Impact of ICT-Based Management Systems on the Economic Well-being of Small-Scale Fishermen, Kilifi County, Kenya',
    focus:
      'Examines digital adoption, household income stability, market access, operational decision-making, and practical livelihood outcomes for artisanal fishers.',
    highlights: 'Field-grounded socioeconomic analysis · Kilifi County coastal communities',
    url: 'https://www.academia.edu/165984956/Impact_of_ICT_Based_Management_Systems_on_the_Economic_Well_being_of_Small_Scale_Fishermen_Kilifi_County_Kenya',
  },
  {
    index: '03',
    publicationType: 'Sustainable Fisheries Governance',
    title:
      'Leveraging ICT for Sustainable Fisheries Management: Evidence from Kilifi County, Kenya',
    focus:
      'Explores catch monitoring, conservation awareness, digital accountability, and data-driven governance for local beach management units and county stakeholders.',
    highlights: 'Policy & governance evidence · digital accountability framework',
    url: 'https://www.academia.edu/166878140/Leveraging_ICT_for_Sustainable_Fisheries_Management_Evidence_from_Kilifi_County_Kenya',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'kilifisher',
    title: 'Kilifisher — ICT-Based Fishermen Management System',
    sector: 'Fisheries & Coastal ICT · Kilifi County',
    category: 'research-ict',
    categoryLabel: 'Research & Technical Systems',
    roleAttribution: 'Lead System Developer & Primary Researcher',
    yearOrPeriod: '2024 – 2025',
    featured: true,
    summary:
      'An offline-first mobile application and three-paper research series addressing catch recordkeeping, GPS landing coordination, and data-driven governance for small-scale fishers in Kilifi County.',
    imagePath: '/assets/projects/kilifisher-system.svg',
    imageAlt: 'Illustration of a fishing boat, coastal landing point, and layered sea data',
    liveUrl:
      'https://www.academia.edu/165984727/Design_and_Implementation_of_an_ICT_Based_Fishermen_Management_System_for_Sustainable_Fisheries_in_Kilifi_County_Kenya',
    liveLabel: 'Read Technical Paper',
    tags: ['Flutter & Dart', 'SQLite Offline-First', 'GPS Tracking', '91 Test Cases (96.7%)'],
    caseStudy: {
      overview:
        'Small-scale fisheries in coastal Kenya frequently rely on fragmented paper logs, making catch verification, safety coordination, and fair market pricing difficult. Kilifisher was designed as an offline-first mobile solution paired with three academic studies evaluating its engineering reliability, economic impact, and governance value.',
      problem:
        'Beach management units and small-scale fishers operate in low-connectivity marine and coastal environments where cloud-only apps fail mid-trip. Without structured local capture and synchronised reporting, stakeholders lack dependable catch data and transparent transaction records.',
      responsibilities: [
        'Conducted field problem analysis and requirements gathering around small-scale fisheries workflows in Kilifi County.',
        'Designed and built the offline-first mobile prototype using Flutter, Dart, and local SQLite persistence.',
        'Implemented catch reporting forms, GPS location capture, and summary dashboards for oversight.',
        'Designed and executed a 91-case functional and reliability test suite, achieving a 96.7% pass rate.',
        'Authored three companion research papers covering system engineering, livelihood impact, and sustainable governance.',
      ],
      technologiesAndMethods: [
        'Flutter & Dart cross-platform mobile interface',
        'SQLite local-first persistence and sync-ready schema design',
        'Device GPS coordinate capture for landing and zone logging',
        'Structured test-case verification (91 test scenarios) and socioeconomic field evaluation',
      ],
      deliverables: [
        'Working offline-first Kilifisher mobile application prototype',
        'System architecture, entity-relationship model, and test verification matrix',
        'Three published research papers hosted on Academia.edu',
      ],
      resultsAndEvidence: [
        '96.7% success rate across 91 documented functional and offline-resilience test cases.',
        'Validated zero-connectivity catch logging and structured retrieval without data loss.',
        'Published 3 peer-accessible papers linking technical implementation to livelihood and conservation governance.',
      ],
    },
  },
  {
    slug: 'wkfn',
    title: 'Western Kenya Foresters Network (WKFN)',
    sector: 'Forestry & Institutional Development',
    category: 'ngo-institutional',
    categoryLabel: 'NGO & Institutional',
    roleAttribution: 'Digital Platform, Institutional Documentation & Policy Support',
    yearOrPeriod: '2025',
    featured: true,
    summary:
      'Institutional website, donor mobilisation positioning, forestry programme structuring, and finance & administration policy documentation for a regional forestry network.',
    imagePath: '/assets/projects/forestry-website.webp',
    imageAlt: 'Forestry and agroforestry organization website displayed on a laptop',
    liveUrl: 'https://wkforesters.vercel.app/',
    liveLabel: 'Visit WKFN Website',
    tags: ['Web Platform', 'Institutional Positioning', 'Donor Mobilisation', 'Finance Policy'],
    caseStudy: {
      overview:
        'Western Kenya Foresters Network brings together forestry professionals and community stakeholders around conservation, knowledge sharing, and sustainable livelihoods. This engagement paired public digital presence with internal institutional readiness.',
      problem:
        'Emerging professional and conservation networks often struggle to engage institutional donors because their public mission, programme focus, and internal finance/governance policies are scattered or undocumented.',
      responsibilities: [
        'Planned, structured, and built the public-facing WKFN website to communicate mission, programmes, and geographic focus clearly.',
        'Drafted institutional positioning copy and donor mobilisation materials tailored to development partners.',
        'Developed foundational finance and administration policy documentation to support governance accountability.',
      ],
      technologiesAndMethods: [
        'Modern responsive web architecture deployed on Vercel',
        'Editorial information architecture separating programmes, membership, and partner engagement',
        'CPA-informed finance and administration policy drafting',
      ],
      deliverables: [
        'Live organisational website (wkforesters.vercel.app)',
        'Donor engagement and institutional narrative framework',
        'Internal finance and administration policy baseline',
      ],
      resultsAndEvidence: [
        'Unified public digital presence presenting WKFN’s forestry mandate and partnership pathways.',
        'Coherent linkage between external donor communication and internal financial governance standards.',
      ],
      privacyNote:
        'Internal governance drafts and donor correspondence remain confidential to the organisation.',
    },
  },
  {
    slug: 'applausy-operations',
    title: 'Applausy HR Consultancy — ICT & Finance Operations',
    sector: 'Corporate Operations & Compliance',
    category: 'business-digital',
    categoryLabel: 'Digital Business Platforms',
    roleAttribution: 'ICT & Finance Operations Lead (Part-Time)',
    yearOrPeriod: 'Feb 2025 – Present',
    featured: true,
    summary:
      'Integrated ICT service delivery, SaaS licence and IT budget management, vendor coordination, eTIMS invoicing, and statutory KRA iTax compliance for an active HR consultancy.',
    imagePath: '/assets/projects/applausy-operations.svg',
    imageAlt: 'Illustrated operations dashboard for finance and IT administration',
    tags: ['IT Service Delivery', 'eTIMS & KRA iTax', 'SaaS & Asset Lifecycle', 'C-Suite Support'],
    caseStudy: {
      overview:
        'Growing service consultancies require dependable IT operations and airtight tax compliance without maintaining separate large departments. At Applausy HR Consultancy, I lead internal ICT delivery alongside finance and statutory compliance administration.',
      problem:
        'Managing executive workstations, third-party software licences, client onboarding, digital invoicing (eTIMS), and multi-schedule KRA statutory obligations concurrently creates operational risk if systems and finance records are disconnected.',
      responsibilities: [
        'Serve as primary IT point of contact for staff: hardware deployment, software configuration, and network troubleshooting.',
        'Provide dedicated technical and administrative support to senior executives.',
        'Manage IT asset lifecycle, SaaS licensing, IT budgets, and third-party vendor payments and escalations.',
        'Manage eTIMS registration, compliant client invoicing, accounts receivable tracking, and debt follow-up.',
        'Register and file statutory obligations (VAT, PAYE, NSSF, SHIF, WHT, TOT, Income Tax, and related levies).',
      ],
      technologiesAndMethods: [
        'KRA iTax & eTIMS digital tax compliance workflows',
        'Accounting software administration and Excel reconciliation models',
        'Vendor escalation tracking and SaaS licence governance',
      ],
      deliverables: [
        'Reliable staff IT support and executive technical continuity',
        'Structured eTIMS invoicing and receivables follow-up cadence',
        'Timely statutory compliance registers and return filings',
      ],
      resultsAndEvidence: [
        'Maintained operational uptime across critical business workflows and executive tools.',
        'Unified IT spend visibility with CPA-backed tax and vendor compliance.',
      ],
      privacyNote:
        'Note on attribution: Core HR recruitment and client HR advisory are delivered by Applausy HR Consultancy; my direct mandate covers ICT operations, executive support, and finance/compliance administration. Client financial figures are strictly confidential.',
    },
  },
  {
    slug: 'kefsswa-operations',
    title: 'KEFSSWA — 30+ User IT Support & Accounting Operations',
    sector: 'Staff Welfare Association · Nairobi',
    category: 'research-ict',
    categoryLabel: 'Research & Technical Systems',
    roleAttribution: 'Assistant Accountant & IT Support Personnel (Full-Time)',
    yearOrPeriod: 'Oct 2025 – Present (Following Feb–Sep 2025 Internship)',
    featured: true,
    summary:
      'Dual operational role providing daily end-user helpdesk support for more than 30 staff alongside cash transaction processing, inventory monitoring, and digital financial recordkeeping.',
    imagePath: '/assets/projects/kefsswa-support.svg',
    imageAlt: 'Helpdesk resolution and digital recordkeeping interface',
    tags: ['30+ Daily Users', 'Helpdesk Support', 'Cash & Digital Records', 'Inventory Tracking'],
    caseStudy: {
      overview:
        'Following an eight-month internship demonstrating accuracy and structured reliability, I was offered a full-time contract combining daily IT user support with core accounting operations at Kenya Forest Service Staff Welfare Association.',
      problem:
        'Daily welfare association operations depend on uninterrupted user workstations, accurate cash and transaction processing, and strict tracking of operational consumables under clear compliance procedures.',
      responsibilities: [
        'Act as primary IT helpdesk contact for 30+ daily users, diagnosing hardware, software, and connectivity issues.',
        'Process cash transactions and maintain accurate digital financial records across entries.',
        'Monitor consumable inventory using tracking systems and escalate unresolved technical or operational issues via defined procedures.',
        'Adhere strictly to organisational health, safety, and data-handling compliance protocols.',
      ],
      technologiesAndMethods: [
        'End-user Windows desktop and peripheral troubleshooting',
        'Digital accounting recordkeeping and Microsoft Excel verification',
        'Consumable inventory tracking and structured ticket escalation',
      ],
      deliverables: [
        'Daily helpdesk resolution for 30+ active staff users',
        'Verified daily cash and digital accounting logs',
        'Tracked consumable inventory and escalation records',
      ],
      resultsAndEvidence: [
        'Promoted from User Support & Operations Assistant intern to full-time Assistant Accountant & IT Support Personnel.',
        'Consistent daily support coverage for 30+ users alongside zero-compromise recordkeeping discipline.',
      ],
      privacyNote:
        'Member financial records and internal welfare balances remain strictly private.',
    },
  },
  {
    slug: 'turn-about-kenya',
    title: 'Turn About Kenya',
    sector: 'Environmental Restoration & Livelihoods',
    category: 'ngo-institutional',
    categoryLabel: 'NGO & Institutional',
    roleAttribution: 'Website Design, Development & Content Structuring',
    yearOrPeriod: '2025',
    featured: false,
    summary:
      'Organisational platform presenting community-led environmental restoration, sustainable livelihoods, programme geography, and partnership pathways.',
    imagePath: '/assets/projects/forestry-planting.webp',
    imageAlt: 'Two community participants holding young tree seedlings at a nursery',
    liveUrl: 'https://turnaboutkenya.vercel.app/',
    liveLabel: 'Visit Website',
    tags: ['Environmental NGO', 'Programme Architecture', 'Web Development'],
    caseStudy: {
      overview:
        'Turn About Kenya works at the intersection of ecological restoration and community resilience. The platform translates field programmes into a clear digital narrative for partners and supporters.',
      problem:
        'Community-focused environmental initiatives need credible, well-organised online documentation so partners can quickly grasp geographic scope, thematic programmes, and collaboration channels.',
      responsibilities: [
        'Designed and developed the responsive web platform.',
        'Structured programme descriptions, impact focus areas, and partner inquiry sections.',
      ],
      technologiesAndMethods: ['Responsive HTML/CSS/JavaScript', 'Structured editorial layout', 'Vercel deployment'],
      deliverables: ['Live website (turnaboutkenya.vercel.app)', 'Programme and partnership information hierarchy'],
      resultsAndEvidence: ['Clear public presentation of restoration initiatives and community engagement channels.'],
    },
  },
  {
    slug: 'gesi-education',
    title: 'GESI — Education Initiative',
    sector: 'Education & Institutional Support',
    category: 'ngo-institutional',
    categoryLabel: 'NGO & Institutional',
    roleAttribution: 'Platform Design & Digital Implementation',
    yearOrPeriod: '2025',
    featured: false,
    summary:
      'Clean institutional web presence articulating educational programmes, mission priorities, and stakeholder engagement for an education-focused initiative.',
    imagePath: '/assets/projects/community-learning.webp',
    imageAlt: 'Children in a classroom setting with their teacher',
    liveUrl: 'https://gesi.vercel.app/',
    liveLabel: 'Visit Website',
    tags: ['Education Platform', 'Institutional Web', 'Stakeholder Clarity'],
    caseStudy: {
      overview:
        'An education initiative platform built to communicate mission priorities, outreach activities, and partnership avenues in an accessible, mobile-friendly layout.',
      problem:
        'Education initiatives require straightforward communication tools that work reliably on low-bandwidth mobile connections for parents, educators, and donors.',
      responsibilities: [
        'Designed and implemented the frontend website architecture.',
        'Organised educational programme sections and contact workflows.',
      ],
      technologiesAndMethods: ['Modern frontend web development', 'Fast-loading static deployment'],
      deliverables: ['Live institutional platform (gesi.vercel.app)'],
      resultsAndEvidence: ['Accessible, responsive web presence tailored to education stakeholders.'],
    },
  },
  {
    slug: 'faith-walking-ministries',
    title: 'Faith Walking Ministries',
    sector: 'Faith-Based & Community Support',
    category: 'ngo-institutional',
    categoryLabel: 'NGO & Institutional',
    roleAttribution: 'Website Design & Development',
    yearOrPeriod: '2025',
    featured: false,
    summary:
      'Community and faith-based organisation website providing ministry overview, outreach programmes, and accessible contact pathways.',
    imagePath: '/assets/projects/hope-builder.webp',
    imageAlt: 'Hope Builder outreach image with a family',
    liveUrl: 'https://faithwalkingministries.vercel.app/',
    liveLabel: 'Visit Website',
    tags: ['Community Platform', 'Outreach', 'Web Design'],
    caseStudy: {
      overview:
        'Digital home for Faith Walking Ministries highlighting community outreach, fellowship activities, and direct engagement channels.',
      problem:
        'Community ministries benefit from a central, welcoming hub where members and partners can locate outreach information without navigating cluttered social feeds.',
      responsibilities: [
        'Designed and built the responsive website.',
        'Structured outreach and fellowship messaging for clarity.',
      ],
      technologiesAndMethods: ['Responsive web stack', 'Clean typographic hierarchy', 'Vercel hosting'],
      deliverables: ['Live website (faithwalkingministries.vercel.app)'],
      resultsAndEvidence: ['Dependable public hub supporting community outreach and enquiries.'],
    },
  },
  {
    slug: 'opya-comp-tech-hub',
    title: 'Opya Comp Tech Hub / SaFi GreenTech',
    sector: 'Technology & Hardware Services',
    category: 'business-digital',
    categoryLabel: 'Digital Business Platforms',
    roleAttribution: 'Website Development & Technical Service Presentation',
    yearOrPeriod: '2024 – 2025',
    featured: false,
    summary:
      'Commercial technology business website showcasing IT hardware solutions, technical services, and green-tech positioning.',
    imagePath: '/assets/projects/digital-literacy.webp',
    imageAlt: 'Digital literacy training and technology services homepage',
    liveUrl: 'https://opya-comp-tech-hub.vercel.app/',
    liveLabel: 'Visit Website',
    tags: ['IT Retail & Services', 'GreenTech', 'Business Website'],
    caseStudy: {
      overview:
        'Built alongside hands-on retail IT support experience at Opya Comp Technology, this platform translates computer hardware, software configuration, and technology solutions into a structured digital storefront.',
      problem:
        'Local technology vendors often rely solely on walk-in foot traffic, lacking a structured online catalogue of their technical capabilities and support services.',
      responsibilities: [
        'Designed and built the business website.',
        'Translated technical support and hardware advisory offerings into clear service categories.',
      ],
      technologiesAndMethods: ['Modern web frontend', 'Service-oriented layout', 'Vercel deployment'],
      deliverables: ['Live business site (opya-comp-tech-hub.vercel.app)'],
      resultsAndEvidence: ['Cohesive digital representation complementing physical technical support operations.'],
    },
  },
  {
    slug: 'suvella-drinks',
    title: 'SUVella Drinks',
    sector: 'Beverage Brand & Commercial Presence',
    category: 'business-digital',
    categoryLabel: 'Digital Business Platforms',
    roleAttribution: 'Website Design & Digital Brand Implementation',
    yearOrPeriod: '2025',
    featured: false,
    summary:
      'Commercial beverage brand website built for product presentation, brand storytelling, and wholesale or retail business enquiries.',
    imagePath: '/assets/projects/suvella-products.webp',
    imageAlt: 'Suvella pineapple, watermelon and orange-pineapple drink packaging',
    liveUrl: 'https://suvella-drinks.vercel.app/',
    liveLabel: 'Visit Website',
    tags: ['Consumer Brand', 'Product Showcase', 'Business Enquiries'],
    caseStudy: {
      overview:
        'A commercial web presence for SUVella Drinks, presenting product lines, brand story, and direct distributor/customer contact.',
      problem:
        'Consumer beverage brands need a clean digital touchpoint where prospective stockists and customers can explore product details and initiate orders.',
      responsibilities: [
        'Designed and implemented the product showcase website.',
        'Structured brand storytelling and enquiry pathways.',
      ],
      technologiesAndMethods: ['Responsive product layout', 'Frontend engineering', 'Vercel deployment'],
      deliverables: ['Live brand platform (suvella-drinks.vercel.app)'],
      resultsAndEvidence: ['Polished commercial storefront supporting brand visibility and trade enquiries.'],
    },
  },
  {
    slug: 'prestige-properties',
    title: 'Prestige Properties',
    sector: 'Real Estate & Property Sector',
    category: 'business-digital',
    categoryLabel: 'Digital Business Platforms',
    roleAttribution: 'Website Design & Development',
    yearOrPeriod: '2025',
    featured: false,
    summary:
      'Property-sector digital platform designed to present real estate listings, advisory credibility, and client viewing enquiries.',
    imagePath: '/assets/projects/prestige-residences.webp',
    imageAlt: 'Prestige Residences real estate website design',
    liveUrl: 'https://prestigeproperties.vercel.app/',
    liveLabel: 'Visit Website',
    tags: ['Real Estate', 'Property Showcase', 'Lead Capture'],
    caseStudy: {
      overview:
        'A clean real estate digital presence presenting property categories, trust signals, and direct client consultation requests.',
      problem:
        'Property buyers and tenants evaluate credibility within seconds; cluttered listing portals often dilute brand trust.',
      responsibilities: [
        'Built the responsive property website.',
        'Organised property showcase blocks and contact calls to action.',
      ],
      technologiesAndMethods: ['Responsive web layout', 'Structured listing presentation'],
      deliverables: ['Live real estate platform (prestigeproperties.vercel.app)'],
      resultsAndEvidence: ['Clear, trustworthy digital presence for property enquiries.'],
    },
  },
  {
    slug: 'weynz-lavie',
    title: 'Weynz Lavie — Artist & Music Brand',
    sector: 'Creative Media & Personal Identity',
    category: 'creative-brands',
    categoryLabel: 'Creative & Personal Brands',
    roleAttribution: 'Creative Web Design & Digital Branding',
    yearOrPeriod: '2025',
    featured: false,
    summary:
      'Personal brand and artist platform built for music identity, visual storytelling, and audience/booking engagement—distinct from corporate and NGO templates.',
    imagePath: '/assets/projects/weynz-lavie-creative.svg',
    imageAlt: 'Artist and music brand visual with vinyl record and sound wave',
    liveUrl: 'https://weynzlavie.vercel.app/',
    liveLabel: 'Visit Artist Platform',
    tags: ['Music Identity', 'Creative Branding', 'Personal Platform'],
    caseStudy: {
      overview:
        'A dedicated artist and music brand website crafted to reflect Weynz Lavie’s creative identity, releases, and booking enquiries.',
      problem:
        'Independent artists need a distinct home base outside social media algorithms to present their artistic story and booking details professionally.',
      responsibilities: [
        'Designed and developed the artist-centric web experience.',
        'Tailored visual pacing and copy tone for a creative audience.',
      ],
      technologiesAndMethods: ['Custom editorial/creative frontend', 'Responsive media layout'],
      deliverables: ['Live artist website (weynzlavie.vercel.app)'],
      resultsAndEvidence: ['Demonstrates range across creative identities alongside institutional and corporate platforms.'],
    },
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'Assistant Accountant & IT Support Personnel (Full-Time Contract)',
    organisation: 'Kenya Forest Service Staff Welfare Association (KEFSSWA)',
    period: 'Oct 2025 – Present',
    employmentType: 'Full-Time Contract',
    location: 'Nairobi, Kenya',
    category: 'professional',
    summary:
      'Dual role combining daily end-user IT helpdesk coverage with accounting and digital recordkeeping, awarded following an eight-month internship.',
    highlights: [
      'Serve as primary IT point of contact for 30+ users daily, resolving hardware, software, and user queries.',
      'Manage cash transaction processing and digital recordkeeping with high accuracy across financial entries.',
      'Monitor consumable inventory using tracking systems and escalate unresolved issues through defined procedures.',
      'Maintain strict compliance with organisational health, safety, and security protocols.',
    ],
  },
  {
    role: 'ICT & Finance Operations Lead (Part-Time)',
    organisation: 'Applausy HR Consultancy',
    period: 'Feb 2025 – Present',
    employmentType: 'Part-Time',
    location: 'Nairobi, Kenya',
    category: 'professional',
    summary:
      'Lead internal IT service delivery, executive support, SaaS/IT budgeting, vendor coordination, and statutory tax compliance.',
    highlights: [
      'Deliver hardware deployment, software configuration, network connectivity, and end-user support across critical operations.',
      'Provide dedicated technical and administrative support to C-suite and senior management.',
      'Oversee IT asset lifecycle, SaaS licensing, IT budgets, vendor payments, and third-party escalations.',
      'Manage eTIMS registration, client onboarding, eTIMS invoicing, accounts receivable, and debt follow-up.',
      'Prepare and file statutory obligations via KRA iTax (VAT, PAYE, NSSF, SHIF, WHT, TOT, Income Tax, and related levies).',
    ],
  },
  {
    role: 'User Support & Operations Assistant (Internship)',
    organisation: 'Kenya Forest Service Staff Welfare Association (KEFSSWA)',
    period: 'Feb 2025 – Sep 2025',
    employmentType: 'Internship',
    location: 'Nairobi, Kenya',
    category: 'professional',
    summary:
      'Supported multi-user transaction processing and structured data handling, leading directly to a full-time dual contract.',
    highlights: [
      'Supported multi-user transaction processing and maintained disciplined digital records.',
      'Adhered consistently to hygiene, safety, and operational compliance standards.',
    ],
  },
  {
    role: 'IT Support Exposure (Retail Technology)',
    organisation: 'Opya Comp Technology',
    period: 'Nov 2024 – Feb 2025',
    employmentType: 'Practical Engagement',
    location: 'Kenya',
    category: 'professional',
    summary:
      'Frontline customer technical advisory, peripheral setup, software installation, and hardware troubleshooting.',
    highlights: [
      'Advised walk-in customers on computer products and peripherals and diagnosed basic technical faults.',
      'Installed and configured software on client devices while keeping accurate digital transaction records.',
    ],
  },
  {
    role: 'Community Hospitality & Engagement Volunteer',
    organisation: 'Shining Hope for Communities (SHOFCO)',
    period: 'Apr 2024 – Present',
    employmentType: 'Volunteer',
    location: 'Nairobi, Kenya',
    category: 'community',
    summary:
      'Multi-stakeholder event hospitality, logistics coordination, and clear communication in active community settings.',
    highlights: [
      'Coordinated logistics and stakeholder communication across community events with calm composure.',
    ],
  },
  {
    role: 'Emergency Response Volunteer',
    organisation: 'Kenya Red Cross Society – Pwani Chapter',
    period: 'Nov 2019 – Nov 2024',
    employmentType: 'Volunteer (5 Years)',
    location: 'Mombasa, Kenya',
    category: 'community',
    summary:
      'Five years of frontline community emergency response across coastal communities, supporting over 1,000 community members.',
    highlights: [
      'Supported more than 1,000 community members in high-pressure emergency situations.',
      'Built calm coordination, rapid communication, and reliable operational follow-through.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    qualification: 'Certified Public Accountant (CPA) — Part III Candidate',
    institution: 'KASNEB, Kenya',
    period: 'Ongoing',
    detail:
      'Focus areas: Financial Management, Management Accounting, Corporate Governance, IT Budgeting & Licence Administration.',
  },
  {
    qualification: 'BSc. Computer Science — Second Class Lower Division',
    institution: 'Pwani University, Kilifi, Kenya',
    period: 'Sep 2019 – Oct 2024',
    detail:
      'Core coursework: Computer Networks & Telecommunications (OSI, TCP/IP, LAN/WAN), Operating Systems, Systems Administration, Software Engineering, Database Systems (SQL).',
  },
  {
    qualification: 'Kenya Certificate of Secondary Education (KCSE) — Grade B Plain',
    institution: 'Sawagowo High School',
    period: '2015 – 2018',
    detail: 'Foundation in mathematics, sciences, and analytical reasoning.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Operating Systems, Networks & Hardware',
    items: [
      'Windows (Desktop & Server)',
      'Linux (Ubuntu / Command Line)',
      'TCP/IP · LAN/WAN · DNS · DHCP',
      'Active Directory (Academic)',
      'PC Assembly, Peripherals & Fault Diagnosis',
      'User Account & SaaS Licence Administration',
    ],
  },
  {
    title: 'Software, Data & Web Technologies',
    items: [
      'Flutter / Dart & SQLite (Offline-First)',
      'SQL & Database Systems',
      'HTML / CSS · JavaScript · PHP',
      'Python · WordPress · Supabase · Git',
      'Advanced Microsoft Excel & MS Office Suite',
    ],
  },
  {
    title: 'Accounting, Tax & Institutional Documentation',
    items: [
      'QuickBooks · Odoo · Zoho · Wakili',
      'KRA iTax & eTIMS Registration / Invoicing',
      'VAT, PAYE, NSSF, SHIF, WHT & TOT Filings',
      'Bank, Petty Cash & M-Pesa Reconciliations',
      'Grant Proposals, Concept Notes & Policies',
      'English (Advanced) · Swahili (Native)',
    ],
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'offline-first-coastal-fisheries',
    index: '01',
    category: 'Systems & Field Research',
    readTime: '5 min read',
    dateLabel: 'Kilifisher Field Notes',
    title: 'Why Offline-First Design Matters More Than Dashboards in Rural & Coastal ICT',
    excerpt:
      'Lessons from building and testing the Kilifisher fisheries management prototype across 91 test cases in Kilifi County.',
    relatedProjectSlug: 'kilifisher',
    relatedUrl:
      'https://www.academia.edu/165984727/Design_and_Implementation_of_an_ICT_Based_Fishermen_Management_System_for_Sustainable_Fisheries_in_Kilifi_County_Kenya',
    relatedUrlLabel: 'Read full paper on Academia.edu',
    body: [
      'Many development software projects begin with an attractive cloud dashboard and assume steady mobile broadband at the point of data capture. In coastal landing sites and rural field settings, that single assumption breaks adoption within days.',
      'While designing Kilifisher in Kilifi County, the central engineering priority was making local persistence non-negotiable. Using Flutter with a structured SQLite storage layer ensured catch logs and GPS coordinates could be recorded reliably without network coverage and verified cleanly once connectivity returned.',
      'Equally important was disciplined testing before any claims of readiness. Running 91 structured test cases—covering input validation, local storage integrity, GPS capture, and dashboard sync states—exposed edge cases early and yielded a 96.7% pass rate across verified scenarios.',
      'For NGOs and county programmes commissioning digital tools, the takeaway is straightforward: software value is determined in low-signal field conditions, not in office demonstrations.',
    ],
    takeaways: [
      'Design local database schemas (such as SQLite) as first-class citizens, not an afterthought.',
      'Validate field software with documented test cases rather than informal walkthroughs.',
      'Pair technical design with economic and governance studies so tools match user incentives.',
    ],
  },
  {
    slug: 'bridging-it-and-finance-compliance',
    index: '02',
    category: 'ICT & Finance Operations',
    readTime: '4 min read',
    dateLabel: 'Operational Governance',
    title: 'The Cost of Separating IT Administration from Finance & Tax Compliance in SMEs',
    excerpt:
      'How connecting SaaS licensing, vendor oversight, eTIMS invoicing, and KRA iTax schedules prevents quiet operational leakage.',
    relatedProjectSlug: 'applausy-operations',
    body: [
      'In small and mid-sized organisations, technology decisions and financial compliance frequently sit in separate rooms. Software subscriptions renew automatically on company cards without asset tracking, while finance teams chase invoices and tax documentation after the fact.',
      'In practice, IT administration and finance operations share the exact same backbone: accurate registers. Knowing which staff member holds a software licence, when a hardware vendor SLA expires, and how client onboarding connects to eTIMS invoicing eliminates duplicated spend and compliance delays.',
      'Combining a Computer Science foundation with CPA Part III accounting discipline allows one operational lens across both sides—linking vendor coordination and IT budgets directly to monthly reconciliations and statutory filings such as VAT, PAYE, NSSF, SHIF, and WHT.',
    ],
    takeaways: [
      'Maintain a single asset and SaaS licence register tied directly to budget approvals.',
      'Standardise client onboarding so eTIMS invoicing and accounts receivable follow-up start cleanly.',
      'Treat IT vendor coordination and statutory filing calendars with the same documented discipline.',
    ],
  },
  {
    slug: 'donor-ready-profiles-and-policies',
    index: '03',
    category: 'Grant Writing & Institutional Readiness',
    readTime: '4 min read',
    dateLabel: 'NGO & Network Advisory',
    title: 'What Donors Look For Beyond a Good Idea: Institutional Positioning and Policy Clarity',
    excerpt:
      'Reflections from supporting community and forestry networks with websites, donor materials, and finance policy baselines.',
    relatedProjectSlug: 'wkfn',
    relatedUrl: 'https://wkforesters.vercel.app/',
    relatedUrlLabel: 'Explore WKFN platform',
    body: [
      'Strong community initiatives often lose funding opportunities not because their fieldwork lacks merit, but because their public presence and internal documentation fail to answer basic due-diligence questions.',
      'When prospective partners review an NGO or professional network, they look for three aligned signals: a coherent public mission and programme geography, realistic project budgets tied to measurable outputs, and written finance and administration policies showing how funds will be safeguarded.',
      'Helping organisations such as Western Kenya Foresters Network align their public website narrative with donor mobilisation documents and governance policies turns scattered goodwill into institutional credibility.',
    ],
    takeaways: [
      'Keep public websites clear on mission, geographic scope, active programmes, and partner contact.',
      'Back every concept note with an internal finance and administration policy baseline.',
      'Present budgets and deliverables in plain, verifiable language free of inflated claims.',
    ],
  },
  {
    slug: 'end-user-support-without-overhead',
    index: '04',
    category: 'End-User IT Operations',
    readTime: '3 min read',
    dateLabel: 'Helpdesk Practice',
    title: 'Supporting 30+ Daily Users Reliably Without Enterprise Helpdesk Overhead',
    excerpt:
      'Practical habits—inventory tracking, calm triage, and clear escalation paths—that keep growing offices running smoothly.',
    relatedProjectSlug: 'kefsswa-operations',
    body: [
      'You do not need an expensive enterprise ticketing suite to deliver dependable IT support for a 30-to-50 person office. What you do need is predictable triage, clean consumable inventory tracking, and clear escalation boundaries.',
      'In dual-role environments like staff welfare associations, end-users need fast answers on workstation access, peripherals, software updates, and transaction tools. Logging recurring faults reveals whether a problem is user training, aging hardware, or network configuration.',
      'Equally valuable is composure under pressure—a habit shaped as much by five years of Red Cross emergency response volunteering as by systems administration coursework.',
    ],
    takeaways: [
      'Document recurring user issues to spot hardware or network bottlenecks early.',
      'Track consumables and spares systematically so small shortages do not halt daily work.',
      'Define clear escalation criteria before urgent disruptions occur.',
    ],
  },
];

export const DELIVERY_ATTRIBUTION_MATRIX = [
  {
    area: 'ICT Support, Infrastructure & Digital Records',
    deliveredBy: 'Fidel Odipo (Independent)',
    scopeNote: 'Direct helpdesk, hardware/network setup, SaaS/asset administration, and SQL/web builds.',
  },
  {
    area: 'Finance Operations, Reconciliations & Tax Compliance',
    deliveredBy: 'Fidel Odipo (Independent / Operational Role)',
    scopeNote: 'Bookkeeping, QuickBooks/Odoo/Zoho/Wakili support, eTIMS, and KRA iTax filing workflows.',
  },
  {
    area: 'Technical Grant Writing, Research & Organisational Profiles',
    deliveredBy: 'Fidel Odipo (Independent)',
    scopeNote: 'Concept notes, funding proposals, policy baselines, and technical research documentation.',
  },
  {
    area: 'Corporate HR Consultancy & Recruitment Mandates',
    deliveredBy: 'Applausy HR Consultancy (Partner Organisation)',
    scopeNote:
      'Formal HR advisory and recruitment are delivered through Applausy HR Consultancy; Fidel leads internal ICT & finance operations and collaborates on digital business processes.',
  },
];
