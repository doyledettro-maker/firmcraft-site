import type { BlogPost } from '@/lib/resources'

export const spreadsheetClose: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'the-spreadsheet-that-runs-the-close',
  title: 'The spreadsheet that runs the close',
  description:
    'Many finance processes depend on spreadsheets, macros and one person\'s memory. Why they come first in any AI project, and how to document them.',
  summary:
    'In most mid-size finance teams, critical steps of the close run on spreadsheets, macros and knowledge held by one or two people. AI cannot improve a process nobody has written down. Inventory those spreadsheets, document what each one does and who depends on it, and decide which to automate, which to move into the ERP and which to leave alone.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Month-end close',
  keywords: [
    'spreadsheet risk finance',
    'end user computing controls',
    'month-end close spreadsheets',
    'document finance processes AI',
    'replace Excel finance process',
  ],
  body: [
    {
      type: 'p',
      text: 'Ask a controller how the close works and the answer will mention the ERP. Ask how a specific step works, say the intercompany reconciliation or the revenue deferral schedule, and the answer is often a spreadsheet. It has tabs nobody else edits, a macro written by someone who left, and a set of steps one person carries in their head.',
    },
    {
      type: 'p',
      text: 'These spreadsheets are not a failure. They exist because the ERP did not do something the business needed, and someone capable filled the gap. But they are systems in their own right, without the controls, documentation or backup that a system normally has.',
    },
    { type: 'h2', text: 'Why this matters before any AI project' },
    {
      type: 'ul',
      items: [
        'AI needs a written process to follow. If the steps live only in one person\'s head, the first job is to get them out.',
        'The spreadsheet often holds the real business rules: allocation keys, exceptions, thresholds, the adjustments that are always made. An AI built only on the ERP data will miss them.',
        'Key-person risk is already there. If the person who runs the file is out at month-end, the close slips. Documenting the process lowers that risk whether or not AI is ever used.',
        'Auditors increasingly ask about spreadsheets that feed the financial statements. A clean inventory answers that question too.',
      ],
    },
    { type: 'h2', text: 'Take an inventory' },
    {
      type: 'p',
      text: 'Start with a simple list. For each spreadsheet that feeds the close or management reporting, record:',
    },
    {
      type: 'checklist',
      items: [
        'What it does, in one sentence.',
        'Where its inputs come from: ERP exports, bank files, other spreadsheets, emails.',
        'Where its outputs go: a journal, a report, a reconciliation, a board pack.',
        'Who runs it, who else can, and how long it takes each period.',
        'Any macros, links to other files or manual overrides.',
        'What would go wrong, and how fast, if it were wrong or missing.',
      ],
    },
    {
      type: 'p',
      text: 'Most teams find more of these files than they expected. A few will matter far more than the rest.',
    },
    { type: 'h2', text: 'Write down the steps, with the person who runs them' },
    {
      type: 'p',
      text: 'For the files that matter, sit with the person who runs each one and record the steps as they do them, including the checks they make by eye and the adjustments they make from memory. This is where the real rules surface. AI can help here: recording and transcribing the walk-through, drafting the procedure from it, and listing the formulas and macros in the file. The person who runs it then corrects the draft.',
    },
    { type: 'h2', text: 'Decide what happens to each one' },
    {
      type: 'table',
      head: ['Option', 'When it fits'],
      rows: [
        [
          'Move it into the ERP',
          'The ERP can now do the job, often through a feature that was added after the spreadsheet was built, such as allocations, recurring journals or intercompany postings.',
        ],
        [
          'Automate it with AI and plain automation',
          'The work involves gathering and matching data from several places, reading documents or drafting explanations, with a person reviewing the result.',
        ],
        [
          'Keep it, with controls',
          'It works, it is low risk, and the effort to change it is not worth it. Lock the formulas, document it and name a backup person.',
        ],
        [
          'Retire it',
          'Nobody uses the output anymore. This happens more often than people expect.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Not every step needs AI. Many spreadsheet steps are fixed calculations that plain automation or the ERP handles better and more cheaply. Use AI where the work involves reading, judging similarity or writing, and keep the arithmetic in systems built for it.',
    },
    { type: 'h2', text: 'What it leads to' },
    {
      type: 'p',
      text: 'A finance team that has done this has a written close, fewer single points of failure and a clear list of where AI will help. That list usually points to the same places: reconciliation exceptions, accrual support, intercompany matching and variance commentary. See [Where AI fits in the month-end close](/resources/insights/where-ai-fits-in-the-month-end-close).',
    },
  ],
  related: [
    { href: '/resources/insights/where-ai-fits-in-the-month-end-close', label: 'Where AI fits in the month-end close' },
    { href: '/resources/guides/ai-readiness-scorecard-for-erp-companies', label: 'AI readiness scorecard for companies running an ERP' },
    { href: '/diagnostic', label: 'The Diagnostic' },
  ],
}
