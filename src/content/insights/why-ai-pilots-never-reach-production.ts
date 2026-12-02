import type { BlogPost } from '@/lib/resources'

export const pilotsStall: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'why-ai-pilots-never-reach-production',
  title: 'Why AI pilots in finance never reach production',
  description:
    'Most AI pilots stall between the demo and daily use. The six reasons it happens in finance and operations, and how to plan a pilot that ships.',
  summary:
    'AI pilots stall because they are built to impress rather than to run: they use clean sample data, skip the write step and the approvals, have no baseline and no owner, and stop once the easy cases work. A pilot that ships is scoped as the first release of a production system, with real data, controls, a measure and an owner from day one.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Delivery',
  keywords: [
    'AI pilot to production',
    'AI pilot failure',
    'AI proof of concept finance',
    'scaling AI pilots',
    'AI implementation finance team',
  ],
  body: [
    {
      type: 'p',
      text: 'The demo went well. The AI read a stack of invoices, drafted a variance explanation and answered questions about open orders. Six months later it is still a demo. The team uses it now and then, nobody has changed how the work is done, and the sponsor is asking what the money bought.',
    },
    {
      type: 'p',
      text: 'This pattern is common enough that it is worth naming the causes. In finance and operations, there are six.',
    },
    { type: 'h2', text: 'Six reasons pilots stall' },
    { type: 'h3', text: '1. The pilot used clean data' },
    {
      type: 'p',
      text: 'A pilot built on twenty hand-picked invoices will look accurate. Production brings handwritten notes, credit memos, duplicate suppliers and the vendor who changes the layout every quarter. If the pilot never saw the messy cases, its accuracy number means little.',
    },
    { type: 'h3', text: '2. It stopped before the write step' },
    {
      type: 'p',
      text: 'Reading and summarizing is the easy part. A pilot that never posts anything to the ERP never meets the integration, the permissions or the approvals, which is where most of the real work is. See [Your AI can read the ERP. Can it post to it?](/resources/insights/ai-that-posts-to-your-erp).',
    },
    { type: 'h3', text: '3. There was no baseline' },
    {
      type: 'p',
      text: 'Without a measure of how long the work took and how often it went wrong before the pilot, nobody can say whether the pilot helped. Decisions to fund the next step then come down to opinion. See [How to measure an AI project before it starts](/resources/insights/measure-an-ai-project-before-it-starts).',
    },
    { type: 'h3', text: '4. Nobody owned it' },
    {
      type: 'p',
      text: 'A pilot run by an innovation team or an outside vendor has no home in the department that does the work. When the pilot ends, the department head did not ask for it, does not run it and has no reason to change the process around it.',
    },
    { type: 'h3', text: '5. The last stretch of accuracy was never planned' },
    {
      type: 'p',
      text: 'Getting the common cases right is quick. Getting the rest right takes rules for exceptions, better source data, review steps for the cases the AI cannot handle, and time spent on real errors. Pilots rarely budget for this, so they end in the place where the work gets hard.',
    },
    { type: 'h3', text: '6. Nobody planned who runs it afterward' },
    {
      type: 'p',
      text: 'Someone has to host it, watch it, fix it when a supplier changes a format and keep costs in check. If that is not decided, the safest choice for everyone is to leave it as a pilot.',
    },
    { type: 'h2', text: 'Plan the pilot as the first release' },
    {
      type: 'p',
      text: 'The fix is to stop treating the pilot as an experiment and scope it as the first release of something that will run. That changes what goes into it:',
    },
    {
      type: 'checklist',
      items: [
        'One process, one owner in the department that does the work.',
        'A baseline taken from real volumes and real error rates before anything changes.',
        'Real data from the start, including the awkward cases.',
        'The write step and the approvals included, even if posting stays manual at first.',
        'An acceptance measure agreed in advance, stated as a result, not a feature list.',
        'Time set aside after go-live to work through real errors.',
        'A named answer to who hosts, monitors and maintains it after acceptance.',
      ],
    },
    { type: 'h2', text: 'For sponsors: ask for results, not pilots' },
    {
      type: 'p',
      text: 'Boards and private equity sponsors are right to be tired of pilots. The better question to ask management is not how many AI pilots are running, but which process now runs differently, what it cost before and what it costs now. One workflow in production with a measured result is worth more than ten demonstrations.',
    },
    {
      type: 'p',
      text: 'At Century Dental of Huntley, the measure was simple: insurance reimbursements now arrive 20 days sooner, and two planned hires were not needed. That is the kind of result a pilot should be built to produce.',
    },
  ],
  related: [
    { href: '/resources/insights/measure-an-ai-project-before-it-starts', label: 'How to measure an AI project before it starts' },
    { href: '/diagnostic', label: 'The Diagnostic' },
    { href: '/how-we-work', label: 'How Firmcraft works' },
  ],
}
