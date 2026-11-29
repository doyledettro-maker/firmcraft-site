import type { BlogPost } from '@/lib/resources'

export const ownAtEnd: BlogPost = {
  section: 'guides',
  draft: true,
  slug: 'what-you-should-own-when-an-ai-project-ends',
  title: 'What you should own when an AI project ends',
  description:
    'A handover checklist for AI projects: code, AI instructions and tests, data, accounts and access, operations, knowledge and contract terms. Ends with a one-week test.',
  summary:
    'When an AI project ends, the company should hold everything needed to run, change, move or switch off the system without the people who built it: the source code and configuration, the AI instructions and test cases, its data and logs, admin access to every account in its own name, a runbook, and contract terms that say all of this is the company\'s.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Handover',
  keywords: [
    'AI project handover checklist',
    'AI vendor exit plan',
    'who owns AI code',
    'AI implementation deliverables',
    'AI vendor lock-in',
  ],
  body: [
    {
      type: 'p',
      text: 'Many AI projects end with a working system that the company cannot run, change or move without the firm that built it. The accounts are in the builder\'s name, the instructions the AI follows live in someone\'s head, and nobody inside knows how to pause it. That is a dependency the company did not choose.',
    },
    {
      type: 'p',
      text: 'Use this checklist before signing a contract, to set out what will be delivered, and again at handover, to confirm it was. It applies whoever builds the system, including Firmcraft. Firmcraft\'s own position is on the [Adaptable Software](/adaptable-software) page: the client owns the source code, the data and the infrastructure configuration, and can change the software without Firmcraft\'s involvement.',
    },
    { type: 'h2', text: 'Code and configuration' },
    {
      type: 'checklist',
      items: [
        'The complete source code, in a repository owned by the company, with its history.',
        'The infrastructure configuration that defines where and how the system runs, so it can be rebuilt elsewhere.',
        'The deployment pipeline and instructions for releasing a change.',
        'The automated tests, and a note of how to run them.',
        'A list of third-party components and services used, with their licenses and who holds each account.',
      ],
    },
    { type: 'h2', text: 'AI instructions, definitions and tests' },
    {
      type: 'checklist',
      items: [
        'The instructions each AI agent follows, under version control, with the current version marked.',
        'Which models are used, for which tasks, and with which settings.',
        'The written business definitions and rules the system depends on, owned by the relevant department.',
        'The tools and permissions each agent has, written down.',
        'The test cases with known correct answers, and the most recent results, so any change to the model or instructions can be checked.',
      ],
    },
    { type: 'h2', text: 'Data and records' },
    {
      type: 'checklist',
      items: [
        'Where every kind of data the system stores is held, and confirmation that each store is in an account the company controls.',
        'A way to export that data in a usable format.',
        'The audit trail of what the system did and who approved it, and how long it is kept.',
        'What, if anything, the builder or any AI provider retains, and on what terms.',
      ],
    },
    { type: 'h2', text: 'Accounts and access' },
    {
      type: 'checklist',
      items: [
        'Administrator access, in the company\'s name, to every service the system uses: cloud hosting, AI model providers, monitoring, email or messaging, domains.',
        'Billing for those services in the company\'s name, or a documented plan to move it.',
        'Credentials stored in the company\'s own password manager or secrets store, never in documents or chat.',
        'A list of every account the builder can still reach, and the steps to remove that access.',
        'No part of the system running on a personal account belonging to anyone at the builder.',
      ],
    },
    { type: 'h2', text: 'Operations' },
    {
      type: 'checklist',
      items: [
        'A runbook covering how to pause each agent, restart the system, roll back a change and restore from backup.',
        'The manual procedure to fall back on when the system is paused, and the people who know it.',
        'Monitoring and alerts that go to someone at the company.',
        'A list of known issues and limits.',
        'A change log of what was changed after go-live, and why.',
      ],
    },
    { type: 'h2', text: 'People and knowledge' },
    {
      type: 'checklist',
      items: [
        'A named internal owner for the system, trained to run it day to day.',
        'Written notes on the main design decisions and the reasons for them.',
        'A recorded handover session that walks through the system, the runbook and the tests.',
      ],
    },
    { type: 'h2', text: 'Contract terms' },
    {
      type: 'checklist',
      items: [
        'Ownership of the code, configuration, instructions, documentation and data stated in the agreement.',
        'No restriction on who may work on the system later: the company\'s own staff, another firm, or AI coding tools.',
        'Any reused components from the builder\'s library licensed or handed over on the same basis.',
        'What help the builder will give during a transition to another provider, and on what terms.',
      ],
    },
    { type: 'h2', text: 'The one-week test' },
    {
      type: 'p',
      text: 'The simplest way to confirm a handover is to run the system for a week without contacting the builder. During that week, the internal owner should be able to:',
    },
    {
      type: 'ol',
      items: [
        'Pause an agent and run the manual procedure in its place.',
        'Change a business rule or an approval threshold, test it, and release it.',
        'Rotate a credential without breaking anything.',
        'Find what the system did on a given day last month, and who approved it.',
        'Answer an auditor\'s question about how a specific entry was prepared.',
        'Read the bill for every service the system uses.',
      ],
    },
    {
      type: 'p',
      text: 'Anything that cannot be done in that week is a gap in the handover. Close it before the final payment.',
    },
  ],
  related: [
    { href: '/adaptable-software', label: 'Adaptable Software' },
    { href: '/resources/insights/controls-for-ai-agents-in-finance', label: 'Controls an AI agent needs before it touches the general ledger' },
    { href: '/managed-ai-services', label: 'Managed AI services' },
  ],
}
