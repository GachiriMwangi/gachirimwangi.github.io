// ============================================================
//  SITE CONTENT — everything the site shows lives in this file.
//  Source: docs/PROFILE_UPDATE_PLAN.md (sections 4, 6 and 8).
//
//  To feed the site:
//    • New system  → add one object to `systems` (+ an image in src/assets/)
//    • New role    → add to `roles` and `journey`
//    • New review  → add to `testimonials`
//  Any image left as `null` renders as a labelled placeholder.
//
//  Lines marked TODO are facts still open in section 3 / 11 of the plan.
// ============================================================

import {
  heroPhoto,
  aboutPhoto,
  bgImage,
  cvPdf,
  resumePdf,
  malariaImg,
  kijaniImg,
  bloomImg,
  systemShots,
} from './assets'

// TODO (plan §3 #1): confirm the degree name on the certificate.
// It is used everywhere on the site, so changing it here fixes every mention.
const DEGREE = 'BSc. Computer Science'

// ── Personal ────────────────────────────────────────────────
export const personal = {
  name: 'Gachiri Mwangi',
  firstName: 'Gachiri',
  titleLine: 'Full Stack Engineer · Head of Business, GarviTek IT Solutions',
  typing: [
    'Full Stack Engineer',
    'Head of Business, GarviTek',
    'Technical Support Team Lead, Kusoya',
    'Systems Builder',
  ],
  tagline: 'I build the systems that run businesses, and I lead the business that builds them.',
  shortBio:
    'Full stack engineer and Head of Business at GarviTek IT Solutions, where I led the build of six industry systems for construction, real estate, healthcare, agriculture, legal practice and retail. I also lead technical support at Kusoya Limited. Based in Nairobi.',
  longBio: [
    "I'm a full stack engineer from Nairobi. I work with React on the frontend, Laravel (PHP) on the backend and SQL underneath, and I bring AI into systems where it is actually useful.",
    'I wear two hats. At GarviTek IT Solutions I am Head of Business, and I spearheaded the design and build of its six industry systems: MyMjengo for construction, Corazonest for rentals, GarvoMeds for hospitals, JWFarms for farms, Garvocate for law firms and GStores for stock and inventory. Each one is deployed and available for a live demo.',
    "At Kusoya Limited I lead the technical support team for Solid J, Kusoya's Integrated Facilities Management System. I train clients, write the documentation, work with the frontend and backend teams on new features, and I integrated an AI customer support chatbot into the live platform.",
    `Both roles come back to the same idea: start with how a business really works, then build technology that fits it. I graduated from JKUAT in 2025 with a ${DEGREE}, Second Class Honours (Upper Division).`,
  ],
  degree: DEGREE,
  location: 'Nairobi, Kenya',
  contacts: {
    email: 'gachirimwangi2021@gmail.com',
    businessEmail: 'gmwangi@garviteksolutions.com',
    phone: '+254 112 211 691',
    whatsapp: 'https://wa.me/254112211691',
    linkedin: 'https://www.linkedin.com/in/gachiri-mwangi/',
    github: 'https://github.com/gachirimwangi',
    garvitek: 'https://garviteksolutions.com',
  },
  cvPath: cvPdf,
  // TODO (plan §7): the one-page resume is out of date. Set to null to hide it.
  resumePath: resumePdf,
  photos: {
    hero: heroPhoto,          // portrait, 3:4
    about: aboutPhoto,        // portrait, 4:5
    background: bgImage,      // dark landscape behind the hero and CV band
    garvitekLogo: null,       // TODO (plan §10): copy from the garvitek project
  },
  stats: [
    { value: '6',    label: 'Industry systems led at GarviTek' },
    { value: '6',    label: 'Industries served' },
    { value: '2021', label: 'Building software since' },
    { value: 'BSc',  label: 'JKUAT, Second Class Upper' },
  ],
}

// ── Roles (side by side, kept separate) ─────────────────────
export const roles = [
  {
    id: 'garvitek',
    title: 'Head of Business',
    org: 'GarviTek IT Solutions',
    orgUrl: 'https://garviteksolutions.com',
    start: '2026',
    end: 'Present',
    location: 'Nairobi',
    logo: null, // TODO: GarviTek logo (shown instead of `mark` once added)
    mark: 'GT',
    summary:
      'GarviTek is a Nairobi-based technology business that helps organisations work smarter through software, automation and connected systems.',
    highlights: [
      "Spearheaded the design and build of GarviTek's six industry systems, from requirements through to deployment.",
      'Leads client relationships, product demonstrations and the shaping of each engagement: product licence, custom build, systems renovation, or support and maintenance.',
      // TODO (plan §11 #5): add "Works with Benard Ndung'u, Head of Operations." once confirmed.
    ],
    contact: 'gmwangi@garviteksolutions.com',
  },
  {
    id: 'kusoya',
    title: 'Technical Support Team Lead',
    org: 'Kusoya Limited',
    orgUrl: null,
    start: 'Jan 2025',
    end: 'Present',
    location: 'Westlands, Nairobi',
    logo: null, // TODO: Kusoya logo, if you want one shown
    mark: 'K',
    summary:
      "Leading technical support for Solid J, Kusoya's Integrated Facilities Management System.",
    // TODO (plan §6.3 note): keep the 100% and 30% figures only if you can back them up.
    highlights: [
      'Leads the technical support team for Solid J, keeping client satisfaction close to 100%.',
      'Runs client training on Solid J and new features. Training cut support tickets by 30%.',
      'Integrated an AI customer support chatbot into the live IFMS platform.',
      "Writes and maintains the system's technical documentation and support procedures.",
      'Works with the frontend and backend teams on new features, API communication and quality analysis.',
    ],
    previous: {
      title: 'Software Developer Intern',
      start: 'May 2024',
      end: 'Jan 2025',
      location: 'Agip House, Nairobi',
      highlights: [
        'Full stack development with React and Laravel, focused on the React frontend.',
        'Contributed ideas that became features of the Kusoya Facilities Management System, now Solid J.',
        "Took part in code reviews and debugging sessions, and kept the team's minutes.",
        'Moved to full-time employment on the strength of the internship.',
      ],
    },
  },
]

// ── Systems I've led (GarviTek) ─────────────────────────────
// TODO (plan §11 #2): fill `stack` for each system. An empty stack is hidden.
// TODO (plan §11 #3): add `demo.url` if a system gets a public demo link.
// `gallery`: screenshots for the detail page. Each null slot shows a placeholder.
export const systemsIntro =
  'Six industry systems, designed, built and deployed at GarviTek IT Solutions. I spearheaded each one, from understanding how the business works to putting the system in front of its users. Every one is live and available for a demo.'

const GARVITEK = 'GarviTek IT Solutions'
const MY_ROLE = 'Spearheaded design and build'

export const systems = [
  {
    slug: 'mymjengo',
    name: 'MyMjengo',
    category: 'Construction Project Management Information System (PMIS)',
    industry: 'Construction',
    audience: 'Contractors, consultants and project owners',
    oneLine:
      'Gives contractors control of projects, materials, labour, approvals and budgets, from the site store to the boardroom.',
    detail:
      'Covers every phase of a build, from ground works (site clearing, excavation, trenches) to final finishing. Every project, phase and task has a budget that is tracked against actual spending, so every shilling is accounted for.',
    highlights: [
      'Projects, phases and tasks in one view, with budget vs. actual spending',
      'Materials requested, approved, received and issued through the system',
      'Requisitions and purchase orders routed to the right approver, with a clear record of who approved what',
    ],
    org: GARVITEK,
    myRole: MY_ROLE,
    status: 'Deployed',
    demo: { url: null, bookable: true },
    stack: [],
    ...systemShots('mymjengo'),
    clientStory: 'isawil',
    launched: null,
  },
  {
    slug: 'corazonest',
    name: 'Corazonest',
    category: 'Rental Management System',
    industry: 'Real estate',
    audience: 'Landlords, property managers and agencies',
    oneLine:
      'Manages the whole tenancy, from units and tenants to invoices, rent collection, arrears, maintenance and exits.',
    detail: null,
    highlights: ['Units and tenants', 'Invoicing and rent collection', 'Arrears tracking', 'Maintenance requests', 'Tenant exits'],
    org: GARVITEK,
    myRole: MY_ROLE,
    status: 'Deployed',
    demo: { url: null, bookable: true },
    stack: [],
    ...systemShots('corazonest'),
    clientStory: null,
    launched: null,
  },
  {
    slug: 'garvomeds',
    name: 'GarvoMeds',
    category: 'Hospital Management Information System (HMIS)',
    industry: 'Healthcare',
    audience: 'Hospitals, clinics and medical centres',
    oneLine:
      'Connects patient care and hospital administration, including records, appointments, pharmacy, laboratory and billing.',
    detail: null,
    highlights: ['Patient records', 'Appointments', 'Pharmacy', 'Laboratory', 'Billing'],
    org: GARVITEK,
    myRole: MY_ROLE,
    status: 'Deployed',
    demo: { url: null, bookable: true },
    stack: [],
    ...systemShots('garvomeds'), // TODO (plan §3 #12): screens are branded "MedMate"; confirm how it relates to Docs Near You
    clientStory: null,
    launched: null,
  },
  {
    slug: 'jwfarms',
    name: 'JWFarms',
    category: 'Farm Management System',
    industry: 'Agriculture',
    audience: 'Farms, ranches and agribusinesses',
    oneLine:
      'Brings structure to farm operations, covering crops, livestock, inputs, labour, harvests and the costs behind them.',
    detail:
      'Built for large-scale farmers who need full control of livestock and produce. Tracks animal health records, breeding cycles, feed schedules and produce inventory alongside crops, inputs and labour costs.',
    highlights: ['Livestock health and breeding', 'Feed schedules', 'Crops and harvests', 'Inputs and labour', 'Produce inventory', 'Costs per activity'],
    org: GARVITEK,
    myRole: MY_ROLE,
    status: 'Deployed',
    demo: { url: null, bookable: true },
    stack: [],
    ...systemShots('jwfarms'),
    clientStory: null,
    launched: null,
  },
  {
    slug: 'garvocate',
    name: 'Garvocate',
    category: 'Legal Practice Management System',
    industry: 'Legal',
    audience: 'Law firms and legal departments',
    oneLine:
      "Organises a law firm's matters, clients, documents, deadlines and billing in one place.",
    detail: null,
    highlights: ['Matters', 'Clients', 'Documents', 'Deadlines', 'Billing'],
    org: GARVITEK,
    myRole: MY_ROLE,
    status: 'Deployed',
    demo: { url: null, bookable: true },
    stack: [],
    ...systemShots('garvocate'),
    clientStory: null,
    launched: null,
  },
  {
    slug: 'gstores',
    name: 'GStores',
    category: 'Stock and Inventory Management System',
    industry: 'Retail and distribution',
    audience: 'Shops, wholesalers and multi-store businesses',
    oneLine:
      'Tracks stock across stores and outlets, including purchases, sales, transfers, balances and reorder levels.',
    detail: null,
    highlights: ['Multi-store stock', 'Purchases and sales', 'Transfers between outlets', 'Live balances', 'Reorder alerts'],
    org: GARVITEK,
    myRole: MY_ROLE,
    status: 'Deployed',
    demo: { url: null, bookable: true },
    stack: [],
    ...systemShots('gstores'),
    clientStory: null,
    launched: null,
  },
]

// ── Other work (not GarviTek products) ──────────────────────
// `hidden: true` keeps an entry out of the site until it is confirmed.
export const otherWork = [
  {
    slug: 'malaria-prediction',
    name: 'Malaria Prediction, Kenya',
    context: 'Final-year group project, JKUAT · Sept 2024 – Apr 2025',
    description:
      'A machine learning system, built with fellow students, that predicts malaria case loads per county in Kenya for the coming months, to help health authorities plan resources. It combines historical case data with live weather data from the OpenWeather API and serves predictions through a conversational interface with text-to-speech and speech-to-text, so people can use it whatever their literacy level.',
    // TODO (plan §3 #11): confirm your part
    myPart: 'Data processing, model training and the application interface',
    tags: ['Python', 'Machine Learning', 'NLP', 'OpenWeather API', 'TTS / STT'],
    image: malariaImg,
  },
  {
    // TODO (plan §11 #4): personal work or GarviTek? If GarviTek, move to experience.renovated.
    slug: 'client-websites',
    name: 'Client websites',
    context: 'Client project · e.g. Kijani Galleries',
    description:
      'Business websites built or rebuilt for speed, mobile use, search visibility and easy updates.',
    myPart: null,
    tags: ['Web design', 'Responsive', 'SEO'],
    image: kijaniImg,
  },
  {
    slug: 'beauty-business-system',
    name: 'Beauty and cosmetics business system',
    context: 'Client project · e.g. Bloom Beauty and Essentials',
    description:
      "A system to run a beauty business (bookings, clients, products and stock, sales and staff), plus SEO work that grew the business's visibility.",
    myPart: null,
    tags: ['Business system', 'Bookings', 'SEO'],
    image: bloomImg,
  },
  {
    // TODO (plan §3 #12): what is Docs Near You? Unhide once confirmed.
    slug: 'docs-near-you',
    name: 'Docs Near You',
    context: 'Pending',
    description: '',
    myPart: null,
    tags: [],
    image: null,
    hidden: true,
  },
]

// ── Experience beyond builds ────────────────────────────────
export const experience = {
  intro:
    "Besides the systems I've led, I've worked closely on platforms in other industries and understand how they work, inside and out.",
  workedWith: [
    {
      name: 'Integrated Facilities Management (IFM)',
      description:
        'Asset registers, preventive maintenance, work orders, helpdesks, vendors and service contracts.',
      via: "Through Kusoya's Solid J",
      icon: 'building',
    },
    {
      name: 'IoT systems',
      description:
        'Sensors, meters and connected devices feeding live data, dashboards and alerts into business systems.',
      via: null,
      icon: 'cpu',
    },
  ],
  renovated: [
    {
      name: 'Websites',
      description: 'Rebuilt for speed, mobile use, search visibility and easy content updates.',
      icon: 'globe',
    },
    {
      name: 'Beauty and cosmetics management systems',
      description: 'Bookings, client profiles, products and stock, sales and staff schedules.',
      icon: 'sparkle',
    },
  ],
  closing: 'Whether I built it or inherited it, I make it work better.',
}

// ── Skills and stack ────────────────────────────────────────
export const skills = [
  { group: 'Frontend',  items: ['React', 'JavaScript', 'HTML & CSS'] },
  { group: 'Backend',   items: ['Laravel', 'PHP', 'REST APIs'] },
  { group: 'Data',      items: ['SQL', 'MySQL'] },
  { group: 'AI and ML', items: ['AI integration (support chatbot)', 'Python', 'Machine learning', 'NLP'] },
  { group: 'Systems',   items: ['Business process automation', 'Systems renovation', 'IFM', 'IoT integration'] },
  { group: 'Practice',  items: ['Git and GitHub', 'Technical documentation', 'QA', 'Client training', 'Team leadership'] },
  { group: 'Business',  items: ['Requirements analysis', 'Product demos', 'Client engagement'] },
  { group: 'Languages', items: ['English', 'Swahili'] },
]

export const courses = [
  { name: 'Microsoft Azure Fundamentals', provider: 'Microsoft',   date: 'May – Jul 2023' },
  { name: 'React, Laravel and SQL',       provider: 'Simplilearn', date: 'Oct – Dec 2023' },
]

// ── How I work ──────────────────────────────────────────────
// (named `workProcess`, not `process`, so it never shadows Node's global during the SSR build)
export const workProcess = [
  { step: '01', title: 'Discover', text: 'Map how work really flows through the business: its people, processes and existing systems.' },
  { step: '02', title: 'Design',   text: 'Agree requirements, user journeys and an interface the team will enjoy using.' },
  { step: '03', title: 'Build',    text: 'Clean, secure, maintainable code, delivered in stages so progress shows early.' },
  { step: '04', title: 'Launch',   text: 'Smooth deployment, safe data migration and hands-on training.' },
  { step: '05', title: 'Support',  text: 'Ongoing maintenance, monitoring and improvement as the business changes.' },
]
export const processClosing =
  'Every business runs differently, so I begin by understanding how yours works, and only then recommend the technology that fits.'

// ── Journey (newest first) ──────────────────────────────────
export const journey = [
  { date: '2026 – Present',       title: 'Head of Business',            where: 'GarviTek IT Solutions, Nairobi', type: 'business' },
  { date: 'Jan 2025 – Present',   title: 'Technical Support Team Lead', where: 'Kusoya Limited, Westlands',      type: 'experience' },
  { date: 'Sept 2021 – May 2025', title: `${DEGREE}, Second Class Honours (Upper)`, where: 'JKUAT, Juja',       type: 'education' },
  { date: 'Sept 2024 – Apr 2025', title: 'Malaria Prediction ML (final-year project)', where: 'JKUAT',          type: 'project' },
  { date: 'May 2024 – Jan 2025',  title: 'Software Developer Intern',   where: 'Kusoya Limited, Agip House',     type: 'experience' },
  { date: '2023',                 title: 'Azure Fundamentals (Microsoft); React, Laravel, SQL (Simplilearn)', where: 'Online', type: 'course' },
  { date: '2017 – 2021',          title: 'KCSE, A−',                    where: "St. Mary's Boys High School, Nyeri", type: 'education' },
]

// ── Testimonials ────────────────────────────────────────────
// `relatesTo`: a system slug (links to its page) or an otherWork slug.
export const testimonials = [
  {
    id: 'isawil',
    // TODO (plan §3 #9): confirm name and title (Murimi/CEO vs Mwangi/Managing Director)
    // and get Isawil's permission before going live.
    name: 'Isaac Murimi',
    role: 'CEO',
    org: 'Isawil Contractors and Traders',
    text: 'Gachiri delivered our construction management system ahead of schedule with exceptional attention to detail. The system has streamlined how we manage our projects and has made a real difference to our operations.',
    initials: 'IM',
    avatar: null,
    relatesTo: 'mymjengo',
  },
  {
    id: 'kijani',
    name: 'Rachel Mwangi',
    role: 'Founder',
    org: 'Kijani Galleries',
    text: 'Gachiri built us a fully functional, responsive website that we now use to run our business and connect with clients daily. He understood exactly what we needed and delivered a polished product we are proud of.',
    initials: 'RM',
    avatar: null,
    relatesTo: 'client-websites',
  },
  {
    id: 'bloom',
    name: 'Pauline Mburu',
    role: 'Founder',
    org: 'Bloom Beauty and Essentials',
    text: 'Gachiri built a system to manage and run my beauty business, and handled our SEO work that has helped us grow our visibility and reach more customers. Highly recommend him for any web development work.',
    initials: 'PM',
    avatar: null,
    relatesTo: 'beauty-business-system',
  },
]

// ── Contact form topics ─────────────────────────────────────
export const contactTopics = [
  { value: 'job',   label: 'Job or collaboration' },
  { value: 'demo',  label: 'Book a GarviTek demo' },
  { value: 'other', label: 'Something else' },
]

// ── Helpers ─────────────────────────────────────────────────
export const findSystem = slug => systems.find(s => s.slug === slug)
export const findWork   = slug => otherWork.find(w => w.slug === slug)
