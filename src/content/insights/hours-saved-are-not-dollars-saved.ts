import type { BlogPost } from '@/lib/resources'

export const hoursSavedNotDollars: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'hours-saved-are-not-dollars-saved',
  title: 'Hours saved are not dollars saved: where freed capacity has to go',
  description:
    'Time freed by AI only reaches the P&L when someone decides where it goes. The four places freed capacity can land, and how to make each one show up.',
  summary:
    'Hours saved by AI become money only when the freed time is put somewhere specific: a hire not made, more volume with the same team, people moved to revenue or cash work, or fewer errors and adjustments. Decide the destination, the owner and the measure before go-live, or the hours disappear into the working day.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Value',
  keywords: [
    'AI ROI',
    'hours saved AI',
    'AI cost savings P&L',
    'AI capacity redeployment',
    'AI business case CFO',
  ],
  body: [
    {
      type: 'p',
      text: 'An AI project reports that it saves a certain number of hours a week. The finance team looks at the next quarter and sees the same headcount, the same overtime and the same close calendar. Both are telling the truth. The hours were saved, and nothing happened to them.',
    },
    {
      type: 'p',
      text: 'Freed capacity is a resource. It turns into a financial result only when someone decides where it goes and changes a plan, a budget or a role to match. This post sets out where it can go and how to make sure it gets there.',
    },
    { type: 'h2', text: 'Why saved hours rarely reach the P&L' },
    {
      type: 'ul',
      items: [
        'The savings are spread thin. Twenty minutes a day across fifteen people is real time, but no single person has a free afternoon, so nothing changes.',
        'Work expands to fill the time. Without a decision, people use the hours on tasks that were deferred, on more checking, or on the next request that arrives.',
        'No budget line moves. If the hiring plan, the temporary staff budget and the overtime forecast stay the same, the savings have nowhere to show up.',
        'Nobody owns the result. The project team owns the tool. The department head owns the people. Neither is asked what happened to the time.',
      ],
    },
    { type: 'h2', text: 'The four places freed capacity can go' },
    {
      type: 'table',
      head: ['Destination', 'What changes', 'How it shows up'],
      rows: [
        [
          'A hire not made',
          'A planned hire, a backfill, temporary staff or regular overtime is removed from the plan.',
          'Lower payroll or contract cost against the plan, in the budget line that would have carried it.',
        ],
        [
          'More volume, same team',
          'The business grows and the team absorbs more transactions, customers or entities without adding people.',
          'Cost per transaction or per entity falls; headcount stays flat while volume rises.',
        ],
        [
          'Revenue or cash work',
          'People move to collections, customer follow-up, sales support or other work that produces revenue or brings cash in sooner.',
          'Revenue handled per person, days sales outstanding, or cash received sooner.',
        ],
        [
          'Fewer errors and less risk',
          'Time goes to review and control, and the work itself has fewer mistakes.',
          'Fewer post-close adjustments, write-offs, duplicate payments or audit findings.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Most projects land in more than one place. The point is to name them in advance, so that each one has an owner and a number.',
    },
    { type: 'h2', text: 'What it looks like when it works' },
    {
      type: 'p',
      text: 'At Century Dental of Huntley, the work automated was insurance reimbursement. The receptionist and a dental assistant had been spending their time on it. Once it was automated, they returned to the work their roles are meant for, and the practice did not need to make two hires, worth about $160,000 a year. Insurance reimbursements also now arrive 20 days sooner. One project produced a cost that was avoided and cash that arrived earlier, and both can be checked.',
    },
    {
      type: 'p',
      text: 'At Rumble Bee Tree Service, the freed time went to revenue. Administrative work that had taken a large share of the owner\'s week moved to an AI agent, and the business\'s capacity for revenue-generating work tripled. The measure there is work the company can take on, not hours saved.',
    },
    {
      type: 'p',
      text: 'In both cases the destination was clear: specific people, specific work, and a result the owner could see. More detail is on the [Selected Work](/work) page.',
    },
    { type: 'h2', text: 'Concentrate the savings so they add up to a decision' },
    {
      type: 'p',
      text: 'A small saving spread across a whole department is hard to redeploy. The same total concentrated in one role or one team is easy to act on. When choosing what to automate, favor work that sits with a few people over work that touches everyone a little. That choice often matters more to the financial result than the size of the saving.',
    },
    { type: 'h2', text: 'Decide the destination before go-live' },
    {
      type: 'p',
      text: 'The time to decide where capacity goes is before the system is live, while the change is still a plan. Write down, for each process:',
    },
    {
      type: 'checklist',
      items: [
        'Where the freed time will go, using one or more of the four destinations above.',
        'Who owns that result. Usually the department head, not the project team.',
        'Which budget line, plan or measure will change, and the expected amount.',
        'The date the result will be checked, after the new process has settled and run through at least one month-end.',
        'What will happen if the time is not redeployed by that date.',
      ],
    },
    {
      type: 'p',
      text: 'This works best alongside a baseline taken before anything changes. See [How to measure an AI project before it starts](/resources/insights/measure-an-ai-project-before-it-starts).',
    },
    { type: 'h2', text: 'What to report to the board' },
    {
      type: 'p',
      text: 'Report the result in the terms the board already uses: cost avoided against plan, cash received sooner, volume handled per person, and adjustments or write-offs reduced. Hours saved can sit in a footnote as the mechanism. A board can act on dollars and dates. It cannot do much with hours.',
    },
  ],
  related: [
    { href: '/resources/insights/measure-an-ai-project-before-it-starts', label: 'How to measure an AI project before it starts' },
    { href: '/diagnostic', label: 'The Diagnostic' },
    { href: '/work', label: 'Selected work' },
  ],
}
