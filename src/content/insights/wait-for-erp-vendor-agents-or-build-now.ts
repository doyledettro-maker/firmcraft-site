import type { BlogPost } from '@/lib/resources'

export const waitOrBuild: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'wait-for-erp-vendor-agents-or-build-now',
  title: "Wait for your ERP vendor's agents, or build now?",
  description:
    'A vendor-neutral way to decide which AI work to leave to your ERP vendor and which to build now, without locking yourself in either way.',
  summary:
    "Wait for your ERP vendor when the work sits inside the ERP's own data and standard process and the feature is generally available or close to it. Build now when the work crosses systems, depends on documents and email, relies on your customizations, or costs you real money every month it waits. Either way, build so the work can move to the vendor's feature later.",
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'ERP strategy',
  keywords: [
    'ERP AI agents',
    'ERP vendor AI roadmap',
    'build vs buy AI ERP',
    'AI agents ERP mid-market',
    'should we wait for ERP AI',
  ],
  body: [
    {
      type: 'p',
      text: 'Every major ERP vendor now has an AI roadmap, and most are adding agents that can take actions inside the system. Finance and operations leaders reasonably ask whether to wait for those features rather than build something now that may be replaced in a year.',
    },
    {
      type: 'p',
      text: 'There is no single answer for a whole company. The useful question is narrower: for each piece of work, is the vendor better placed to do it, and what does waiting cost? This post sets out a way to sort that list. It applies to any ERP.',
    },
    { type: 'h2', text: 'What vendor agents are likely to do well' },
    {
      type: 'p',
      text: 'An ERP vendor knows its own data model, posting logic and security model better than anyone else. Agents built by the vendor are likely to be strongest where the work stays inside that system:',
    },
    {
      type: 'ul',
      items: [
        'Standard processes the vendor supports for every customer, such as matching, standard approvals and common inquiries.',
        "Work that uses the ERP's own records and permissions, so access control and the audit trail come with it.",
        'Features that are maintained through upgrades, so the company does not have to maintain them.',
      ],
    },
    { type: 'h2', text: 'Where they are likely to fall short' },
    {
      type: 'ul',
      items: [
        "Timing. A roadmap announcement is not a release. Features often arrive later than announced, in some editions or deployment types first, and with limits in their first versions.",
        "System boundaries. Much of the manual effort in finance sits between systems: email, supplier documents, banks, spreadsheets, a CRM, a warehouse system. A vendor agent is built around the vendor's own system.",
        "Your customizations. Agents are built for the standard product. Custom fields, extensions and company-specific processes may not be supported, or may behave unpredictably.",
        "How your company works. Vendor features are designed for the typical customer. Your approval rules, definitions and exceptions are specific to you.",
        'Cost model. AI features are often licensed separately or on a consumption basis. The cost needs to be known before it is compared with an alternative.',
      ],
    },
    { type: 'h2', text: 'Sorting each use case' },
    {
      type: 'p',
      text: 'List the work you would like AI to handle, one row per process, and answer the same questions for each:',
    },
    {
      type: 'table',
      head: ['Question', 'Points toward waiting', 'Points toward building now'],
      rows: [
        ['Does the work stay inside the ERP?', 'Yes, it uses only ERP records and standard process', 'No, it depends on documents, email or other systems'],
        ['Is the vendor feature available today?', 'Generally available for your edition and deployment', 'Announced only, or in limited preview'],
        ['Does it depend on your customizations?', 'No', 'Yes'],
        ['What does a month of waiting cost?', 'Little; the work is small or not urgent', 'Measurable cost, delay or risk every month'],
        ['Is the process specific to your company?', 'Standard across your industry', 'Specific rules, definitions or exceptions'],
      ],
    },
    {
      type: 'p',
      text: 'Most lists sort into three groups. Some work should wait for the vendor. Some should be built now. And some should be built thin: a small, inexpensive solution designed to be retired when the vendor feature arrives. The cost of waiting comes from a baseline of the current process; see [How to measure an AI project before it starts](/resources/insights/measure-an-ai-project-before-it-starts).',
    },
    { type: 'h2', text: 'Build so that you can switch later' },
    {
      type: 'p',
      text: 'Building now does not have to mean competing with the vendor. A company can build in a way that makes a later move to the vendor feature straightforward:',
    },
    {
      type: 'ul',
      items: [
        "Use the ERP's standard, supported interfaces to read and write data, never direct database changes.",
        "Route anything that changes the books through the ERP's own approval workflow, so the control stays in the ERP whichever tool prepares the entry.",
        'Write down the business definitions, rules and instructions the AI uses in documents the company owns. They carry over to any tool.',
        "Keep the test cases. A set of past cases with known answers is how you compare the vendor feature with your own build when the time comes.",
        'Own the code and accounts. See [What you should own when an AI project ends](/resources/guides/what-you-should-own-when-an-ai-project-ends).',
      ],
    },
    {
      type: 'p',
      text: 'Retiring a well-built solution in favor of a vendor feature is a good outcome. It means the company captured the value early and moved to a supported feature when one existed.',
    },
    { type: 'h2', text: 'Questions to ask your ERP vendor or partner' },
    {
      type: 'ol',
      items: [
        'Is the feature generally available today for our edition, version and deployment, and in our region?',
        'How is it licensed, and how will usage be measured and billed?',
        'Which data does it use, where is that data processed, and is any of it used to train models?',
        'Does it respect our existing roles, permissions and approval workflows?',
        'Does it work with our customizations and extensions?',
        'What does it record in the audit trail, and can we see why it took an action?',
        'Can we turn it off, limit it to some users, or limit what it can change?',
      ],
    },
    {
      type: 'p',
      text: "Firmcraft discloses any vendor relationship before it recommends a product. Sorting this list for a specific company is part of the [Diagnostic](/diagnostic), which measures the current work and recommends what to build, what to wait for and what to leave alone.",
    },
  ],
  related: [
    { href: '/resources/insights/using-ai-with-the-data-in-your-erp', label: 'Using AI with the data already in your ERP' },
    { href: '/resources/guides/what-you-should-own-when-an-ai-project-ends', label: 'What you should own when an AI project ends' },
    { href: '/diagnostic', label: 'The Diagnostic' },
  ],
}
