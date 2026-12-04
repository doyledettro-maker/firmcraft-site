import type { BlogPost } from '@/lib/resources'

export const bottleneckNotModel: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'the-bottleneck-is-rarely-the-model',
  title: 'The bottleneck is rarely the model',
  description:
    'In finance and operations, AI projects rarely stall because the model is not good enough. They stall on data, systems, controls, capacity and ownership.',
  summary:
    'Current AI models are capable enough for most finance and operations work. Projects stall on five other things: data definitions nobody has agreed, ERP and legacy systems that are hard to connect, controls and audit questions left unanswered, a team with no spare time to do the work, and nobody owning the system after launch. Plan for those first.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Delivery',
  keywords: [
    'why AI projects fail',
    'AI adoption barriers finance',
    'AI implementation challenges',
    'AI data readiness',
    'AI ownership after launch',
  ],
  body: [
    {
      type: 'p',
      text: 'When an AI project in finance disappoints, the first suspect is usually the model. It made a mistake, it misread a document, it gave a vague answer. Sometimes that is the cause. More often the model did what it was given to do, and what it was given was the problem.',
    },
    {
      type: 'p',
      text: 'In our work with finance and operations teams, the things that slow AI down are the same things that slowed down every ERP implementation before it. They are worth planning for before choosing any model.',
    },
    { type: 'h2', text: '1. Data definitions nobody has agreed' },
    {
      type: 'p',
      text: 'Revenue means one thing to sales and another to the controller. Customer records are duplicated across entities. Item codes changed after an acquisition and the old ones are still in use. An AI working from this data will give answers that are internally consistent and still wrong. The fix is not a better model. It is a short list of agreed definitions and some cleanup of the master data that the first workflow depends on.',
    },
    { type: 'h2', text: '2. Systems that are hard to connect' },
    {
      type: 'p',
      text: 'The ERP may be modern, but the billing system, the warehouse system or the industry application next to it may not have a usable interface at all. Some vendors charge for access to the company\'s own data. These connections take the most time in most projects, and they are known before the project starts if anyone looks. See [Using AI with the data already in your ERP](/resources/insights/using-ai-with-the-data-in-your-erp).',
    },
    { type: 'h2', text: '3. Controls and audit questions left open' },
    {
      type: 'p',
      text: 'Who approves what the AI produces? What gets logged? What happens when it is wrong? Where is the data processed? If these questions are answered late, the project waits on a security review, a legal review or an auditor. Answering them in the design saves months. See [Controls for AI agents in finance](/resources/insights/controls-for-ai-agents-in-finance).',
    },
    { type: 'h2', text: '4. A team with no spare time' },
    {
      type: 'p',
      text: 'The people who know the process best are the ones closing the books, paying suppliers and chasing customers. The day job comes first, so the AI project gets whatever time is left. Many mid-size companies also have no internal engineers to build or maintain what is designed. Projects that succeed either bring in outside capacity or deliberately free a few hours a week for the process owner, and protect them.',
    },
    { type: 'h2', text: '5. Nobody owns it after launch' },
    {
      type: 'p',
      text: 'Someone has to host the system, watch for errors, update it when a supplier changes a form or an ERP update changes a field, and keep the costs in check. If that owner is not named before go-live, the system decays and people quietly return to the old way. See [What you should own when an AI project ends](/resources/guides/what-you-should-own-when-an-ai-project-ends).',
    },
    { type: 'h2', text: 'What this means for planning' },
    {
      type: 'p',
      text: 'Model choice still matters, especially for cost and for where sensitive data can be processed. But it is usually a smaller decision than the time spent on it suggests, and it can be changed later. The other five cannot be changed later without cost. A useful project plan spends most of its early effort on them:',
    },
    {
      type: 'checklist',
      items: [
        'Agree the definitions and clean the master data the first workflow needs.',
        'Confirm how each system will be read from and written to, before the build.',
        'Settle approvals, logging and data location with finance, IT and the auditors.',
        'Name the process owner and protect the time they need.',
        'Name who hosts, monitors and maintains the system after launch.',
      ],
    },
    {
      type: 'p',
      text: 'Our [AI readiness scorecard for companies running an ERP](/resources/guides/ai-readiness-scorecard-for-erp-companies) covers each of these areas and takes about fifteen minutes.',
    },
  ],
  related: [
    { href: '/resources/guides/ai-readiness-scorecard-for-erp-companies', label: 'AI readiness scorecard for companies running an ERP' },
    { href: '/resources/insights/why-ai-pilots-never-reach-production', label: 'Why AI pilots in finance never reach production' },
    { href: '/diagnostic', label: 'The Diagnostic' },
  ],
}
