import type { BlogPost } from '@/lib/resources'

export const portfolioPlaybook: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'one-ai-playbook-across-different-erps',
  title: 'One AI playbook across portfolio companies that run different ERPs',
  description:
    'Private equity firms want one AI playbook for the portfolio. Each company runs a different ERP. How to standardize the parts that can be standardized.',
  summary:
    'A portfolio AI playbook works when the process, the controls and the measures are standardized and the connection to each company\'s ERP is not. Build each workflow once against a common definition of the work, add a thin connector per system, and report results to the sponsor in the same terms for every company.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Private equity',
  keywords: [
    'private equity AI playbook',
    'portfolio company AI',
    'AI value creation private equity',
    'AI across different ERP systems',
    'PE operating partner AI',
  ],
  body: [
    {
      type: 'p',
      text: 'An operating partner wants the same AI program in every portfolio company: the same invoice processing, the same close support, the same cash forecasting. Then the first three companies turn out to run three different ERPs, two different CRMs and a billing system nobody has touched in ten years. The playbook stalls at the first integration, and each company ends up with its own pilot.',
    },
    {
      type: 'p',
      text: 'The answer is not to wait for every company to move to one system. That takes years and rarely pays for itself on AI grounds alone. The answer is to be precise about which parts of the playbook can be the same everywhere and which parts have to be different.',
    },
    { type: 'h2', text: 'What can be standardized and what cannot' },
    {
      type: 'table',
      head: ['Layer', 'Same in every company?', 'Why'],
      rows: [
        [
          'The process definition',
          'Yes',
          'Three-way match, accrual support or collections follow-up work the same way whatever system holds the data. Write it down once.',
        ],
        [
          'Controls and approvals',
          'Yes',
          'Who approves what, at what threshold, and what gets logged can follow one portfolio policy, with limits set per company.',
        ],
        [
          'Measures and reporting',
          'Yes',
          'Cycle time, cost per transaction, days sales outstanding and exception rates can be defined once and reported the same way to the sponsor.',
        ],
        [
          'The AI workflow itself',
          'Mostly',
          'The instructions, checks and review steps can be shared. Company terms, chart of accounts and approval limits are settings, not new builds.',
        ],
        [
          'The connection to each system',
          'No',
          'Each ERP, CRM or billing system has its own data model and its own way to read and post. This is the part built per company.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Treated this way, the per-company work shrinks to the connector and the settings. The workflow, the controls and the reporting are built once and improved once.',
    },
    { type: 'h2', text: 'Start with a common definition of the data' },
    {
      type: 'p',
      text: 'The connector layer only works if every company maps its data to the same short list of terms: what counts as an open invoice, an approved purchase order, a customer, an entity. This is the same work a finance team does when it builds consolidated reporting after an acquisition, and it has the same traps. Two companies can use the same field name for different things. Agree the definitions first and write them down, or the AI will produce confident answers that do not compare across the portfolio.',
    },
    { type: 'h2', text: 'Pick workflows that travel' },
    {
      type: 'p',
      text: 'Not every use case is a good portfolio candidate. The ones that travel well share three traits:',
    },
    {
      type: 'ul',
      items: [
        'The work exists in nearly every company: supplier invoices, customer collections, the month-end close, reporting to the sponsor.',
        'The inputs are documents and transactions, not judgment that depends on one company\'s market.',
        'The result can be measured in money or days, so the sponsor can compare companies.',
      ],
    },
    {
      type: 'p',
      text: 'Work that depends on a company\'s particular product, customers or sales motion is better handled company by company, after the shared workflows are running.',
    },
    { type: 'h2', text: 'Sequence the rollout' },
    {
      type: 'ol',
      items: [
        'Choose the first workflow and the first company: a company with a clear owner for the process and reasonably clean data.',
        'Take a baseline in that company before anything changes, using the shared measures.',
        'Build the workflow, the controls and the connector, and run it to acceptance.',
        'Write down what was company-specific. That list is the setup checklist for the next company.',
        'Roll to the next company by building its connector and settings, not a new workflow.',
        'Report every company on the same page, in the same measures, each quarter.',
      ],
    },
    { type: 'h2', text: 'Keep the people who run the business' },
    {
      type: 'p',
      text: 'In acquired companies, the founder, the long-serving controller or the one engineer who understands the old system often holds the business together. Pushing an AI program onto them from the top is a quick way to lose them. Bring them in as the owners of the process definition and the approvals. They know where the exceptions are, and the playbook is better for it.',
    },
    { type: 'h2', text: 'Own the result, not the vendor' },
    {
      type: 'p',
      text: 'A portfolio playbook should leave the sponsor and each company owning the workflows, the prompts, the connectors and the data, with documentation good enough for another team to take over. Holding periods end. A playbook that only one vendor can run lowers the value of the thing being sold. See [What you should own when an AI project ends](/resources/guides/what-you-should-own-when-an-ai-project-ends).',
    },
    {
      type: 'note',
      text: 'Firmcraft\'s background is in finance systems through acquisitions, integrations and multi-entity reporting across many ERPs. We build portfolio workflows on that basis: one process, one set of controls, a connector per company.',
    },
  ],
  related: [
    { href: '/resources/insights/hours-saved-are-not-dollars-saved', label: 'Hours saved are not dollars saved' },
    { href: '/resources/guides/what-you-should-own-when-an-ai-project-ends', label: 'What you should own when an AI project ends' },
    { href: '/diagnostic', label: 'The Diagnostic' },
  ],
}
