import type { BlogPost } from '@/lib/resources'

export const postsToErp: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'ai-that-posts-to-your-erp',
  title: 'Your AI can read the ERP. Can it post to it?',
  description:
    'Read-only AI answers questions but leaves the work undone. How to let AI write back to an ERP safely: staged entries, approvals, limits and a full log.',
  summary:
    'AI that can only read the ERP still leaves people to re-key its output, so the saving stays small. Letting it write back is safe when it posts only through the ERP\'s own documents and rules, stages entries for approval above set limits, runs under its own user, and logs every step.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'ERP data',
  keywords: [
    'AI write back ERP',
    'AI post journal entries',
    'AI agent ERP integration',
    'AI accounts payable automation',
    'AI ERP approvals',
  ],
  body: [
    {
      type: 'p',
      text: 'Most first AI projects in finance are read-only. The assistant can find an invoice, summarize a customer\'s history or explain a variance. People like it. Then someone notices that after the AI reads the invoice, a person still types it into the ERP, codes it and routes it for approval. The slow part of the work has not moved.',
    },
    {
      type: 'p',
      text: 'The value in most finance processes sits in the write step: the entry posted, the invoice matched, the cash applied, the customer record updated. Getting there means letting AI write to the system of record, which is exactly where finance leaders are right to be careful.',
    },
    { type: 'h2', text: 'Why teams stop at read-only' },
    {
      type: 'ul',
      items: [
        'Fear of a wrong number in the books, and of finding it after the period is closed.',
        'No clear way to give the AI access without giving it someone\'s login.',
        'Audit questions nobody has answered: who approved the entry, and on what evidence.',
        'Integration work that looks large, so the project is scoped without it.',
      ],
    },
    {
      type: 'p',
      text: 'Each of these has a practical answer. None requires trusting the AI blindly.',
    },
    { type: 'h2', text: 'Five rules for safe write-back' },
    { type: 'h3', text: '1. Post through the ERP\'s own documents, never around them' },
    {
      type: 'p',
      text: 'The AI should create the same documents a person would: a purchase invoice, a journal, a cash receipt. That way the ERP\'s own validation, posting rules, dimensions and period locks apply. Writing directly to tables skips those controls and should be off the table.',
    },
    { type: 'h3', text: '2. Stage first, post second' },
    {
      type: 'p',
      text: 'Most entries should land as drafts or unposted batches that a person reviews and posts. Over time, low-risk items under a set amount can post automatically once the error rate is known. The limit is a business decision, written down, and it can be lowered at any time.',
    },
    { type: 'h3', text: '3. Give the AI its own user and its own permissions' },
    {
      type: 'p',
      text: 'The AI runs as a named service user with only the permissions its job needs. It can create a purchase invoice; it cannot change vendor bank details or approve its own work. Everything it does shows up under that user in the ERP\'s own history.',
    },
    { type: 'h3', text: '4. Attach the evidence' },
    {
      type: 'p',
      text: 'Every staged entry carries what it was based on: the source document, the matched purchase order and receipt, the rule applied, and any exception the AI found. The reviewer approves the entry and the evidence together, which is faster than starting from a blank screen.',
    },
    { type: 'h3', text: '5. Log every step outside the AI' },
    {
      type: 'p',
      text: 'Keep a record of what the AI read, what it proposed, who approved it and what was posted. The log should be held where the AI cannot edit it. Auditors ask for this, and it is also how the team finds and fixes patterns of error.',
    },
    { type: 'h2', text: 'Where write-back pays first' },
    {
      type: 'table',
      head: ['Process', 'What the AI writes', 'Typical control'],
      rows: [
        ['Supplier invoices', 'Unposted purchase invoices, matched to order and receipt', 'Review of exceptions; auto-post under a set amount once accuracy is proven'],
        ['Cash application', 'Proposed matches of receipts to open invoices', 'Review of unmatched and partial items'],
        ['Accruals', 'Draft journals with supporting schedules', 'Controller review before posting'],
        ['Collections', 'Notes and follow-up tasks on customer records', 'Team lead review of messages before they are sent'],
        ['Master data', 'Proposed changes to customer or vendor records', 'Always approved by a person; bank details never changed by AI'],
      ],
    },
    { type: 'h2', text: 'What it takes on the ERP side' },
    {
      type: 'p',
      text: 'Most current ERPs expose the documents above through a supported interface. Older systems may need a staging table or an import file the ERP already accepts. Either way, the integration is usually a few documents and a service user, not a new platform. The harder work is agreeing the approval limits and the exception rules with the people who own the process.',
    },
    {
      type: 'p',
      text: 'For more on access and data location, see [Using AI with the data already in your ERP](/resources/insights/using-ai-with-the-data-in-your-erp). For approval design, see [Controls for AI agents in finance](/resources/insights/controls-for-ai-agents-in-finance).',
    },
  ],
  related: [
    { href: '/resources/insights/controls-for-ai-agents-in-finance', label: 'Controls for AI agents in finance' },
    { href: '/resources/insights/using-ai-with-the-data-in-your-erp', label: 'Using AI with the data already in your ERP' },
    { href: '/how-we-work', label: 'How Firmcraft works' },
  ],
}
