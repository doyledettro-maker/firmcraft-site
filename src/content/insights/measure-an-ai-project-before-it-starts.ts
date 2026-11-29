import type { BlogPost } from '@/lib/resources'

export const measureBeforeYouBuild: BlogPost = {
  section: 'insights',
  slug: 'measure-an-ai-project-before-it-starts',
  title: 'How to measure an AI project before it starts',
  description:
    'Many AI projects in finance are judged on impressions because nobody measured the work beforehand. How to set a baseline a CFO will accept.',
  summary:
    'An AI project can only be judged against a baseline taken before the work changes. Measure volume, time, cycle time and error rate on the current process, agree in advance how the result will be valued, and measure again the same way afterward.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Baselines',
  keywords: [
    'AI ROI finance',
    'measure AI project',
    'AI business case CFO',
    'AI baseline',
    'finance automation metrics',
  ],
  body: [
    {
      type: 'p',
      text: "Many AI projects in finance and operations end without a clear answer to the question that matters to the chief financial officer: did it pay for itself. The project team reports that the tool works and people like it, and the finance team has no way to confirm or dispute the claim. The cause is almost always the same. Nobody measured the work before it changed.",
    },
    {
      type: 'p',
      text: 'A baseline taken before any build starts settles this. It is also the cheapest part of the project, and it frequently changes what gets built.',
    },
    { type: 'h2', text: 'Why the baseline comes first' },
    {
      type: 'p',
      text: "Once a new process is running, the old one is gone. People remember it as slower or faster than it was, and the transaction history no longer shows the old pattern cleanly. A baseline has to be taken while the current process is still the one in use.",
    },
    {
      type: 'p',
      text: "Measuring first also tests the premise of the project. A process that leadership believes takes most of someone's week sometimes turns out to take far less, with the real delay sitting in an approval queue or a missing document. When that happens, the right project is different from the one first proposed, and occasionally the right answer is a configuration change in the ERP rather than any AI at all.",
    },
    { type: 'h2', text: 'What to measure' },
    {
      type: 'p',
      text: 'Five measures cover most finance and operations workflows. Each should be taken for a specific process with a clear start and end, such as "supplier invoice received to invoice approved for payment" or "bank statement available to account reconciled".',
    },
    {
      type: 'ol',
      items: [
        'Volume: how many items move through the process in a period, and how that varies by week, month-end and season.',
        'Effort: staff time per item, and in total, broken out by role. Effort is the measure most often guessed and least often observed.',
        'Cycle time: elapsed time from start to finish, including waiting. Cycle time is often where the money is, because it drives cash, close dates and customer response.',
        'Quality: the rate of errors, rework, exceptions and items that have to be escalated, and how they are found today.',
        'Cost of delay or error: what a late or wrong item costs the business, such as a missed early-payment discount, a late customer invoice, a write-off or an audit adjustment.',
      ],
    },
    { type: 'h2', text: 'Where the numbers come from' },
    {
      type: 'p',
      text: 'The ERP already records much of this. Document creation, approval and posting timestamps give volume and cycle time without anyone filling in a form. Workflow and approval logs show where items wait. Reversal and correction entries give a first view of error rates.',
    },
    {
      type: 'p',
      text: 'Effort is harder, because the ERP records when something happened and not how long a person spent on it. Short time samples work better than surveys. Staff record what they do on the process for a representative period, including a month-end, and the result is checked against volume. Estimates from managers are useful as a cross-check but should not stand alone.',
    },
    {
      type: 'p',
      text: 'Work that happens outside the ERP, in email, spreadsheets and shared folders, needs to be counted too. That is usually where the manual effort is, and it is the work AI is most likely to change.',
    },
    { type: 'h2', text: 'Agree how the result will be valued' },
    {
      type: 'p',
      text: 'Before anything is built, the finance lead and the project owner should agree in writing how a change in each measure will be valued. Hours saved are not cash unless something else happens: a hire is not needed, overtime or temporary staff stop, or people move to work that produces revenue or reduces risk. Faster cycle time is worth something specific, such as days of cash collected sooner or a close completed earlier.',
    },
    {
      type: 'p',
      text: 'Agreeing this in advance keeps the review honest. It prevents a project from being declared a success on a measure chosen after the fact, and it gives the CFO a number that can be compared with other uses of the same budget.',
    },
    {
      type: 'note',
      text: 'Two Firmcraft client results show the kinds of measures that hold up. At Century Dental of Huntley, staff returned to their core roles, so two hires were not needed, worth about $160,000 a year, and insurance reimbursements now arrive 20 days sooner. At Rumble Bee Tree Service, the capacity available for revenue work tripled. Each is stated as a business outcome that the owner can confirm, not as hours saved by a tool. More detail is on the [Selected Work](/work) page.',
    },
    { type: 'h2', text: 'Measure again the same way' },
    {
      type: 'p',
      text: 'After the new process has run long enough to settle, including at least one month-end, take the same measures with the same method. Compare like with like: the same process boundaries, the same kind of period, and volume-adjusted figures where volume has changed.',
    },
    {
      type: 'p',
      text: 'Some results will be better than expected and some worse. Both are useful. A measure that did not move points to the next thing to fix, and a documented result is what justifies the next project.',
    },
    { type: 'h2', text: 'A short checklist' },
    {
      type: 'ul',
      items: [
        'Name the process and its start and end points.',
        'Pull volume and cycle time from ERP timestamps and logs.',
        'Sample staff effort over a representative period, including a month-end.',
        'Record current error, rework and exception rates.',
        'Agree in writing how each change will be valued, and who signs off.',
        'Repeat the same measures after the change, with the same method.',
      ],
    },
    {
      type: 'p',
      text: 'Every Firmcraft engagement starts this way. The [Diagnostic](/diagnostic) measures the current process and produces the baseline that the rest of the work is judged against.',
    },
  ],
  related: [
    { href: '/diagnostic', label: 'The Diagnostic' },
    { href: '/how-we-work', label: 'How Firmcraft works' },
    { href: '/work', label: 'Selected work' },
  ],
}
