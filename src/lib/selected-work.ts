/**
 * Selected work, shared by /work and the homepage section.
 * Every fact here was confirmed by Doyle (Nov 26, 2026; results figures Nov 28; Drewitt Golf Dec 3), including permission
 * to name each client. Do not add details that have not been confirmed.
 */
export type WorkEntry = {
  id: string
  kind: string
  title: string
  place?: string
  summary: string
  body: string[]
  link?: { href: string; label: string }
}

export const selectedWork: WorkEntry[] = [
  {
    id: 'rumble-bee-tree-service',
    kind: 'Client engagement',
    title: 'Rumble Bee Tree Service',
    place: 'Springfield, Illinois',
    summary:
      'A tree service business moved from paper to an AI agent the owner runs from his phone. Capacity for revenue work tripled.',
    body: [
      'Before working with Firmcraft, the owner, Mike Carr, divided his time roughly equally among three things: tree work, administration, and hand-delivering contracts to customers. Most of the business ran on paper.',
      'Firmcraft mapped the administrative work and set up an AI agent for the business, hosted on a dedicated server and managed by Firmcraft, which the owner uses from his phone. Quotes, contracts, and invoicing now run electronically.',
      'The owner now works on the business full time, and the company’s capacity for revenue-generating work has tripled.',
    ],
  },
  {
    id: 'dental-practice',
    kind: 'Capability building',
    title: 'Dr. Sarah Carlson, Century Dental of Huntley',
    place: 'Huntley, Illinois',
    summary:
      'A dentist and practice partner who automated her practice’s insurance reimbursement work herself. Two hires avoided, about $160,000 a year, and reimbursement cash 20 days sooner.',
    body: [
      'Not every engagement ends with Firmcraft delivering a system. Dr. Sarah Carlson is a dentist and the primary partner of Century Dental of Huntley. Firmcraft introduced her to the practical use of artificial intelligence, and she has since automated the practice’s insurance reimbursement work with insurance companies herself. That change freed the receptionist and a dental assistant to return to the work their roles are meant for.',
      'Because both staff returned to their core roles, the practice did not have to hire two people to fill the gap, a cost of about $160,000 a year. Cash from insurance reimbursements now arrives 20 days sooner.',
    ],
  },
  {
    id: 'drewitt-golf',
    kind: 'Client engagement',
    title: 'Drewitt Golf',
    place: 'Jacksonville, Florida',
    summary:
      'Golf instruction from Brett Drewitt, a Korn Ferry Tour winner. Marketing, lesson bookings and payments now run fully automated, and lesson revenue has grown 10x.',
    body: [
      'Drewitt Golf offers short-game instruction from Brett Drewitt, a Korn Ferry Tour winner: private lessons, small-group clinics and week-long club residencies.',
      'Firmcraft fully automated the business’s marketing, lesson bookings and payment operations. Lesson revenue has grown 10x.',
    ],
    link: { href: 'https://drewittgolf.com', label: 'drewittgolf.com' },
  },
  {
    id: 'ai-psm',
    kind: 'Platform architecture, in progress',
    title: 'AI-PSM',
    summary:
      'An agentic AI platform for process safety and asset integrity at oil refineries, which Doyle Dettro is building as Chief Technology Officer.',
    body: [
      'Doyle Dettro is Chief Technology Officer of AI-PSM, an agentic artificial intelligence platform for process safety and asset integrity at oil refineries. He is building the platform with Mike Marshall, PE, who brings the process safety expertise.',
      'The platform’s scoring runs on a deterministic rules engine that is checked against independent reference calculations. Its AI agents draft recommendations that a qualified person approves, and every action is recorded in an audit trail. The same controls carry into Firmcraft’s own deployments.',
    ],
    link: { href: 'https://ai-psm.com', label: 'ai-psm.com' },
  },
  {
    id: 'predictium',
    kind: 'Venture',
    title: 'Predictium',
    summary: 'A software-as-a-service business built on machine learning and operated with full automation.',
    body: [
      'Doyle Dettro founded Predictium, a software-as-a-service business built on machine learning and operated with full automation.',
    ],
  },
]
