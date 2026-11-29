import type { BlogPost } from '@/lib/resources'

export const aiInTheClose: BlogPost = {
  section: 'insights',
  slug: 'where-ai-fits-in-the-month-end-close',
  title: 'Where AI fits in the month-end close',
  description:
    'Which month-end close tasks suit AI today, which should stay with the finance team, and how to choose the first one.',
  summary:
    'AI fits the parts of the month-end close that involve gathering evidence, matching items and drafting explanations: reconciliation exceptions, accrual support, variance commentary, intercompany matching and close follow-up. Judgment calls and the calculations themselves stay with the finance team and the ERP.',
  published: '2026-11-29',
  updated: '2026-11-29',
  topic: 'Month-end close',
  keywords: [
    'AI month-end close',
    'AI financial close',
    'automate account reconciliation',
    'AI variance analysis',
    'AI accruals',
  ],
  body: [
    {
      type: 'p',
      text: 'The month-end close is where many finance teams first look for help from AI, and with reason. It repeats every month, it follows a known calendar, and much of the effort goes into finding and assembling information rather than deciding what to do with it. That last kind of work is where AI is useful today.',
    },
    {
      type: 'p',
      text: 'This post sets out which close tasks suit AI, which do not, and how to choose where to start.',
    },
    { type: 'h2', text: 'Start with where the days go' },
    {
      type: 'p',
      text: 'Before choosing a task, look at the close calendar and the task list and find out which steps hold up the rest. The bottleneck is often not the step people complain about most. It may be a reconciliation that cannot start until a report arrives, or commentary that waits on answers from operations. The [baseline approach](/resources/insights/measure-an-ai-project-before-it-starts) applies here: measure effort and elapsed time by task for one or two closes, then choose.',
    },
    { type: 'h2', text: 'Tasks that suit AI' },
    { type: 'h3', text: 'Reconciliation exceptions' },
    {
      type: 'p',
      text: 'Rule-based matching in the ERP or a reconciliation tool already clears the easy items. AI helps with what is left: reading remittance details, bank references and supporting documents to propose matches for the exceptions, and writing a short note on what each remaining item appears to be. A person reviews the proposals and clears them.',
    },
    { type: 'h3', text: 'Accrual support' },
    {
      type: 'p',
      text: 'Accruals for goods received but not invoiced, services in progress and recurring costs depend on evidence scattered across purchase orders, receipts, contracts and email. An agent can gather that evidence, compare it with prior months and prepare the schedule and draft entries with the support attached. The amounts come from the ERP and the schedule logic. The accountant reviews and posts.',
    },
    { type: 'h3', text: 'Variance commentary' },
    {
      type: 'p',
      text: 'Flux and budget-to-actual analysis needs the numbers, which the ERP and reporting tools already produce, and an explanation, which takes time to gather. AI can draft the first version of the commentary from the underlying transactions, prior commentary and notes from operations, and flag the variances it cannot explain. The controller edits and signs off.',
    },
    { type: 'h3', text: 'Intercompany matching' },
    {
      type: 'p',
      text: 'In groups with several entities, intercompany balances that do not agree hold up consolidation. AI can compare both sides, identify the transactions behind a difference, such as timing, currency or a missing entry, and prepare a note for both entity teams.',
    },
    { type: 'h3', text: 'Close follow-up' },
    {
      type: 'p',
      text: 'Much of a close manager\'s time goes to asking for things: a missing approval, an overdue reconciliation, an answer from a budget owner. An agent can track the task list, send reminders and collect replies, and give the close manager a current view of what is outstanding.',
    },
    { type: 'h2', text: 'Tasks that stay with the finance team' },
    {
      type: 'ul',
      items: [
        'Judgments and estimates: reserves, impairments, revenue recognition conclusions and anything that requires a position the company will defend. AI can assemble the evidence; a qualified person decides.',
        'The calculations themselves: amounts, allocations, currency translation and consolidation adjustments belong in the ERP or in tested code, where they are repeatable. See [controls an AI agent needs](/resources/insights/controls-for-ai-agents-in-finance).',
        'Final posting and sign-off: in the first phase, every entry an agent prepares should be approved by a person before it posts.',
      ],
    },
    { type: 'h2', text: 'Choosing the first task' },
    {
      type: 'p',
      text: 'A good first task has three features. It sits on the critical path of the close, so shortening it shortens the close. It repeats every month at a volume that makes the effort worthwhile. And its output can be checked quickly by the person who does the work today, so errors are caught and the agent can be tuned.',
    },
    {
      type: 'p',
      text: 'Reconciliation exceptions and accrual support often meet all three. Variance commentary is a common second step, because it builds on the same access to transactions and documents.',
    },
    { type: 'h2', text: 'What to expect' },
    {
      type: 'p',
      text: 'The first closes with an agent involved usually take review time while the team learns where to trust it and where to look closely. That time is part of the project and should be planned for. Results should be measured over several closes against the baseline, with effort, elapsed days and post-close adjustments as the main measures.',
    },
    {
      type: 'p',
      text: 'Firmcraft starts close projects with the [Diagnostic](/diagnostic), which measures the current close and identifies the task where an agent will make the most difference.',
    },
  ],
  related: [
    { href: '/diagnostic', label: 'The Diagnostic' },
    { href: '/advisory', label: 'Advisory services' },
    { href: '/resources/insights/measure-an-ai-project-before-it-starts', label: 'How to measure an AI project before it starts' },
  ],
}
