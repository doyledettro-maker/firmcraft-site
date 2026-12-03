import type { BlogPost } from '@/lib/resources'

export const modelReview202612: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'model-review-2026-12',
  title: 'Model review, December 2026: how we judge AI models for finance work',
  description:
    'How Firmcraft reviews AI models for finance and accounting work each quarter: which published evaluations it cites, how it reads them, and what they do not cover.',
  summary:
    'Each quarter Firmcraft reviews which AI models are fit for finance and accounting work, built on published, independent and vendor-run evaluations of tasks such as reconciliation, journal entries, invoice reading and the month-end close. Every figure is cited with its source, its date and who ran it, and scores from different sources are never combined. This first issue sets out the method; the first scored review follows in January 2027.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Model review',
  keywords: [
    'AI models for finance',
    'AI models for accounting',
    'best AI model for accounting',
    'open-weight models finance',
    'AI accounting benchmark',
  ],
  body: [
    {
      type: 'p',
      text: 'New AI models are released every few weeks. A finance team should not have to follow each release to know whether the work it runs on AI is still on a sound footing. This series is how Firmcraft keeps track, and how it decides when a client deployment should change models.',
    },
    { type: 'h2', text: 'What this series is' },
    {
      type: 'ul',
      items: [
        'A scored review each quarter, organized by finance task rather than by model, ending with a plain action for the quarter: none, review or switch.',
        'A short note each month on releases that matter and on changes to the evaluations we cite. When nothing material changes, the note says so in two lines.',
        'A judgment on what the results mean for a finance team: controls, audit evidence, and where the work can run.',
      ],
    },
    { type: 'h2', text: 'Why we cite published evaluations' },
    {
      type: 'p',
      text: 'Several organizations now test AI models on accounting and finance work directly, with tens to hundreds of cases, repeated runs, and results updated as new models appear. Their test sets are larger than any single firm could maintain. Citing them, and saying plainly who ran each one, gives a reader more reliable evidence than a small private test would.',
    },
    { type: 'h2', text: 'The sources' },
    {
      type: 'table',
      head: ['Source', 'What it tests', 'Who runs it'],
      rows: [
        ['[LevelBench-100](https://levelcfo.com/benchmarks/agentic-accounting/)', 'Month-end closes for small companies, plus tasks in finance software portals', 'An accounting services firm'],
        ['[DualEntry Accounting AI Benchmark](https://www.dualentry.com/benchmark)', 'Transaction classification, journal entries, payables, receivables, bank reconciliation, reporting and close', 'An accounting software company'],
        ['[APEX-Accounting](https://www.mercor.com/apex/apex-accounting-leaderboard/)', 'Month-end close tasks written by experienced accountants and scored against detailed rubrics', 'A data company, built with a finance software company'],
        ['[Vals AI Finance Agent](https://www.vals.ai/benchmarks/fabv2)', 'Financial analysis from public company filings', 'An independent evaluation firm'],
        ['[Artificial Analysis Finance and Accounting Index](https://artificialanalysis.ai/indexes/finance-and-accounting)', 'A weighted set of evaluations covering documents, business knowledge and avoiding made-up answers', 'An independent evaluation firm'],
        ['[Nanonets IDP Core Bench](https://benchmarking.nanonets.com/benchmarks/idp)', 'Reading invoices, receipts and forms: fields, tables and text', 'A document software company'],
      ],
      caption: 'Sources as of December 2026. The list is reviewed each quarter.',
    },
    { type: 'h2', text: 'The finance tasks we report on' },
    {
      type: 'table',
      head: ['Task', 'Sources that test it'],
      rows: [
        ['Month-end close and reconciliation', 'LevelBench-100, DualEntry, APEX-Accounting'],
        ['Journal entries, payables and receivables', 'DualEntry'],
        ['Invoice and document reading', 'Nanonets IDP, Artificial Analysis'],
        ['Financial analysis and commentary', 'Vals AI Finance Agent'],
      ],
    },
    { type: 'h2', text: 'How we read and cite the results' },
    {
      type: 'ul',
      items: [
        "Each figure is shown as the source published it, with a link, the date we read it and who ran the evaluation.",
        'Scores from different sources are never added together or averaged. Each source uses its own tasks, grading and scale.',
        'A model is described as fit for a task when it sits in the top group of two or more sources that test that task. We do not name a single best model.',
        'For each task we report the strongest open-weight model, which a company can run inside its own environment, and its gap to the strongest model available only through a provider.',
        'Where a source is run by a software company, we say so, and we note when that company ranks its own product or method.',
        'Cost and speed are reported only where the source measures them, with the source named.',
      ],
    },
    { type: 'h2', text: 'What the published evaluations do not cover' },
    {
      type: 'p',
      text: 'None of the current sources tests the conditions that matter most inside a company running an ERP:',
    },
    {
      type: 'ul',
      items: [
        "Answering questions from ERP data using the company's own written definitions and customizations.",
        'Following approval limits and permissions, and leaving an audit trail.',
        'Declining to answer when information is missing, measured on finance data.',
        "Running on a company's own servers, at the settings and hardware it actually uses.",
        'Multi-entity and multi-currency books of the size a mid-size company keeps.',
      ],
    },
    {
      type: 'p',
      text: 'Firmcraft will add a small set of its own checks aimed only at these gaps, run on synthetic data, and report them separately from the cited results.',
    },
    { type: 'h2', text: 'How we decide to switch a model' },
    {
      type: 'p',
      text: 'For managed deployments, a change of model is a controlled change, handled the same way as any other change to a system that touches the books:',
    },
    {
      type: 'ol',
      items: [
        'A review is triggered when a model newly enters the top group for a task we run, when the current model is retired or changes its terms, or when cost or data location changes materially.',
        "The candidate model is tested on the deployment's own test cases with known answers before any change.",
        'The change is approved by the client owner, documented, and released with the previous model kept ready for rollback.',
        'Results are checked again after release against the same cases.',
      ],
    },
    { type: 'h2', text: 'What to expect next' },
    {
      type: 'p',
      text: 'The first scored review, covering releases through December, follows in January 2027. Each quarterly review uses the same sections in the same order, so results can be compared over time. For how this applies to a specific company, see [Data sovereignty](/sovereignty) and [Managed AI services](/managed-ai-services).',
    },
    {
      type: 'note',
      text: 'Firmcraft receives no payment from any model provider for this review.',
    },
  ],
  related: [
    { href: '/resources/insights/controls-for-ai-agents-in-finance', label: 'Controls an AI agent needs before it touches the general ledger' },
    { href: '/resources/insights/using-ai-with-the-data-in-your-erp', label: 'Using AI with the data already in your ERP' },
    { href: '/managed-ai-services', label: 'Managed AI services' },
  ],
}
