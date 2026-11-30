import type { BlogPost } from '@/lib/resources'

export const controlsForAgents: BlogPost = {
  section: 'insights',
  slug: 'controls-for-ai-agents-in-finance',
  title: 'Controls an AI agent needs before it touches the general ledger',
  description:
    'The controls that let an AI agent work in finance: its own identity, least privilege, segregation of duties, approval gates, audit trail and testing.',
  summary:
    'An AI agent that works in finance should be controlled like a new member of staff with system access: its own identity, the narrowest permissions the task needs, segregation of duties, a person approving what it prepares, a complete audit trail, and testing against known answers before and after every change.',
  published: '2026-11-29',
  updated: '2026-11-29',
  topic: 'Controls',
  keywords: [
    'AI agent controls',
    'AI internal controls finance',
    'AI audit trail',
    'segregation of duties AI',
    'AI general ledger',
  ],
  body: [
    {
      type: 'p',
      text: 'An AI agent is software that can read information, decide on a next step and take an action in another system. In finance, that action might be coding an invoice, proposing a journal entry, matching a payment or chasing an approval. Once an agent can act, it falls inside the company\'s internal control environment, and it needs the same kind of controls that apply to a person with the same access.',
    },
    {
      type: 'p',
      text: 'The controls below are the ones Firmcraft puts in place before an agent is allowed near the general ledger. None of them is new to a controller or an auditor. What is new is applying them to a system rather than a person.',
    },
    { type: 'h2', text: 'Its own identity' },
    {
      type: 'p',
      text: 'The agent should sign in to every system under its own account, never under a staff member\'s login or a shared service account used by other integrations. Every record it creates or changes then carries its name, and its activity can be reviewed, limited or switched off on its own without affecting anyone else.',
    },
    { type: 'h2', text: 'The narrowest permissions the task needs' },
    {
      type: 'p',
      text: 'Give the agent a role built for its task, with access only to the entities, ledgers, document types and functions involved. An agent that prepares accruals does not need to create suppliers or release payments. Permissions should be reviewed in the same access review that covers staff.',
    },
    { type: 'h2', text: 'Segregation of duties' },
    {
      type: 'p',
      text: 'The usual conflicts apply. The same agent should not be able to set up a supplier and approve a payment to it, or prepare a journal entry and approve it. Where one agent supports several steps of a process, the conflicting steps go to separate agents with separate roles, or one of them stays with a person.',
    },
    { type: 'h2', text: 'A person approves by default' },
    {
      type: 'p',
      text: 'In the first phase, everything an agent produces that changes the books should arrive as a draft for a named person to approve. The agent prepares the entry with its supporting evidence and a short explanation of how it reached it, and the approver accepts, edits or rejects it inside the ERP\'s normal approval workflow.',
    },
    {
      type: 'p',
      text: 'Automatic posting can follow for specific, low-risk tasks once the drafts have been reliably right over a defined period. That decision should be written into policy, task by task, with value and account limits, and reviewed periodically. Anything outside the limits returns to approval.',
    },
    { type: 'h2', text: 'An audit trail that explains the action' },
    {
      type: 'p',
      text: 'A standard system log shows what changed and when. For an agent, the trail also needs to show why. Each action should record:',
    },
    {
      type: 'ul',
      items: [
        'the inputs the agent used, such as the documents and records it read;',
        'the model and the version of its instructions that were in use;',
        'the explanation it gave for the action;',
        'who approved it, edited it or rejected it, and when.',
      ],
    },
    {
      type: 'p',
      text: 'With that record, a reviewer can reconstruct any entry months later, and the company can show an auditor how the control operated.',
    },
    { type: 'h2', text: 'Calculations stay in code' },
    {
      type: 'p',
      text: 'Language models are good at reading documents, classifying items, drafting explanations and following procedures. They are not a reliable calculator. Amounts, allocations, currency conversion, tax and anything else with a right answer should be computed by the ERP or by ordinary code that the agent calls, and the agent should report the result rather than produce it. This keeps the numbers repeatable and testable.',
    },
    { type: 'h2', text: 'Testing before go-live and after every change' },
    {
      type: 'p',
      text: 'Before an agent goes live, run it against a set of past cases with known correct answers, including the awkward ones: partial receipts, credit notes, foreign-currency items, items that should be escalated. Record the results. Run the same set again whenever the model, the instructions or the connected systems change. Model providers update their models regularly, and a change that improves one task can degrade another.',
    },
    { type: 'h2', text: 'A way to stop it' },
    {
      type: 'p',
      text: 'Someone in finance should be able to pause an agent immediately, and the process should keep working when it is paused, even if more slowly. That means the manual procedure stays documented and the people who would run it know how.',
    },
    {
      type: 'note',
      text: "The same controls are being built into AI-PSM, the agentic AI platform for process safety and asset integrity at oil refineries that Doyle Dettro is building as its Chief Technology Officer. Its scoring is designed around a deterministic rules engine checked against independent reference calculations, its agents draft recommendations that a qualified person approves, and every action is recorded in an audit trail. See [Selected Work](/work).",
    },
    { type: 'h2', text: 'What an auditor is likely to ask' },
    {
      type: 'ol',
      items: [
        'Which agents can change financial records, and what can each one do?',
        'Who approves what they prepare, and where is the evidence of approval?',
        'How are permissions granted, reviewed and removed?',
        'How is a change to the model or its instructions tested and approved?',
        'Can any entry made or prepared by an agent be traced back to its inputs?',
      ],
    },
    {
      type: 'p',
      text: 'A company that can answer these from records rather than from memory is ready to let an agent work in its books.',
    },
  ],
  related: [
    { href: '/how-we-work', label: 'How Firmcraft works' },
    { href: '/managed-ai-services', label: 'Managed AI services' },
    { href: '/resources/insights/using-ai-with-the-data-in-your-erp', label: 'Using AI with the data already in your ERP' },
  ],
}
