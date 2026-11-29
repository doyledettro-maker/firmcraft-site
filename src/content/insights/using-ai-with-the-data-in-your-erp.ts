import type { BlogPost } from '@/lib/resources'

export const aiAndErpData: BlogPost = {
  section: 'insights',
  slug: 'using-ai-with-the-data-in-your-erp',
  title: 'Using AI with the data already in your ERP',
  description:
    'AI can work with the data in an existing ERP without a new platform, provided access, definitions, write-back and data location are settled first.',
  summary:
    'AI can usually work with the data already in an ERP, without a migration or a new platform. What decides success is how it gets access, whether the business definitions behind the data are written down, how anything it produces goes back into the system, and where the data is processed.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'ERP data',
  keywords: [
    'AI ERP integration',
    'AI with ERP data',
    'connect AI to ERP',
    'ERP data quality AI',
    'AI finance data access',
  ],
  body: [
    {
      type: 'p',
      text: 'Finance and operations leaders often assume that AI requires a new data platform before it can do anything useful. In most mid-size companies that is not the case. The ERP already holds the transactions, master data and history that the work depends on, and an AI system can work from it directly once a few questions are settled.',
    },
    {
      type: 'p',
      text: 'Those questions are about access, meaning, write-back and location. None of them is specific to one ERP, and all of them are easier to answer before a project starts than after.',
    },
    { type: 'h2', text: 'Where the relevant data actually lives' },
    {
      type: 'p',
      text: 'The ERP is the system of record, but it is rarely the only place the work happens. A typical finance process draws on several sources:',
    },
    {
      type: 'ul',
      items: [
        'Transactions and master data in the ERP itself: customers, suppliers, items, the chart of accounts, open documents and posted history.',
        'Reporting views, a data warehouse or reporting database, where some definitions have already been worked out.',
        'Documents outside the ERP: supplier invoices, contracts, statements, emailed approvals and the spreadsheets that hold reconciliations and schedules.',
        'Knowledge that lives only with people: why a customer is always short-paid, which supplier needs a purchase order number in a particular place.',
      ],
    },
    {
      type: 'p',
      text: 'AI is often most useful in the gap between the ERP and those other sources, matching a document to a transaction, explaining an exception, or preparing an entry from evidence that arrived by email. Mapping all of the sources for a process is the first step.',
    },
    { type: 'h2', text: 'Access: read first, through its own identity' },
    {
      type: 'p',
      text: 'The safest starting point is read-only access through a dedicated account that belongs to the AI system and to nobody else. That account gets only the companies, tables or reports the process needs, and its activity is logged like any other user. Shared logins and borrowed credentials make it impossible to tell later what the system did and what a person did.',
    },
    {
      type: 'p',
      text: "Most modern ERPs offer an API or reporting interface suited to this. Older or heavily customized systems may need a reporting database or scheduled extracts instead. Either approach works, provided the data the AI sees is current enough for the task. Month-end work can often run on a nightly extract, while order or cash questions may need live reads.",
    },
    { type: 'h2', text: 'Definitions matter more than access' },
    {
      type: 'p',
      text: 'Access alone does not produce correct answers. A model asked for "revenue by customer last quarter" has to know which accounts count as revenue, whether intercompany sales are excluded, how credit memos are treated, which entity and currency to report in, and what "last quarter" means under the fiscal calendar. Finance teams carry these definitions in their heads and in report logic. An AI system needs them written down.',
    },
    {
      type: 'p',
      text: 'Writing them down is usually the most valuable work in the early part of a project, and it benefits the finance team whether or not AI is involved. The result is a short, maintained set of business definitions, owned by finance, that the AI system reads and that reports can be checked against.',
    },
    { type: 'h2', text: 'Data quality: fix what the process touches' },
    {
      type: 'p',
      text: 'Master data problems that people work around every day, such as duplicate suppliers, inconsistent item descriptions or customers set up under several names, become visible quickly when AI is pointed at them. It is tempting to treat this as a reason to clean up everything first. A narrower approach works better: identify the data the chosen process depends on, fix that, and put a rule in place to keep it fixed.',
    },
    { type: 'h2', text: 'Write-back: through the front door' },
    {
      type: 'p',
      text: "When an AI system proposes a journal entry, codes an invoice or updates a record, the change should go into the ERP through the same interfaces a person would use, so that the ERP's own validation, posting rules and approval workflow apply. Writing directly to database tables bypasses those controls and can leave the system in a state that its own reports do not explain.",
    },
    {
      type: 'p',
      text: 'In the first phase, most write-back should arrive as a draft or a pending document for a person to approve. The controls that make this safe are covered in a separate post on [controls an AI agent needs before it touches the general ledger](/resources/insights/controls-for-ai-agents-in-finance).',
    },
    { type: 'h2', text: 'Multi-entity and multi-currency' },
    {
      type: 'p',
      text: 'Companies with several legal entities, currencies or ERP instances need extra care. The AI system has to know which entity it is working in, which rates apply, how intercompany balances are matched and eliminated, and where local rules differ. These are the same questions a new finance hire has to learn, and they should be part of the written definitions from the start.',
    },
    { type: 'h2', text: 'Where the data is processed' },
    {
      type: 'p',
      text: "Finally, decide where the model runs and what it is allowed to send outside the company's environment. Some work can run on models hosted inside the company's own cloud account or on dedicated hardware. Some is appropriate for a hosted model under terms the company has reviewed. The decision depends on the data involved, contractual obligations and the company's own policies. Firmcraft's position is described on the [Data Sovereignty](/sovereignty) page.",
    },
    { type: 'h2', text: 'Questions to settle before starting' },
    {
      type: 'ol',
      items: [
        'Which sources, inside and outside the ERP, does the process use?',
        'How will the AI system read the data, under what account, and how current does it need to be?',
        'Which business definitions does the process depend on, and who in finance owns them?',
        'Which master data does the process touch, and what has to be fixed first?',
        'How will output go back into the ERP, and who approves it?',
        'Where will the data be processed, and under what terms?',
      ],
    },
  ],
  related: [
    { href: '/advisory', label: 'Advisory services' },
    { href: '/sovereignty', label: 'Data sovereignty' },
    { href: '/managed-ai-services', label: 'Managed AI services' },
  ],
}
