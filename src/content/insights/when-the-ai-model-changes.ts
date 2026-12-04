import type { BlogPost } from '@/lib/resources'

export const modelChanges: BlogPost = {
  section: 'insights',
  draft: true,
  slug: 'when-the-ai-model-changes',
  title: 'When the AI model changes: cost, quality and switching providers',
  description:
    'AI models are replaced every few months and prices move. How to keep a finance workflow stable, forecast running costs and avoid being tied to one provider.',
  summary:
    'The model behind an AI workflow will change during the life of the workflow, whether the provider retires it, changes its price or a better one appears. Plan for it: keep a test set of real cases, separate the workflow from the model, track cost per transaction, cap spend, and decide in advance what evidence is needed to switch.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Model review',
  keywords: [
    'AI model switching',
    'LLM vendor lock-in',
    'AI running costs forecast',
    'AI token costs finance',
    'open source LLM hosting',
  ],
  body: [
    {
      type: 'p',
      text: 'An ERP is chosen for ten years or more. The AI model inside a workflow built on top of it may last a year. Providers retire models, change prices and change behavior between versions. New models appear that are cheaper or better at a specific task. A finance team that plans as if the model were fixed will be surprised, usually at an inconvenient time.',
    },
    {
      type: 'p',
      text: 'None of this is a reason to wait. It is a reason to build workflows that expect the model to change.',
    },
    { type: 'h2', text: 'What can go wrong' },
    {
      type: 'ul',
      items: [
        'A provider retires the model, with notice that may be shorter than the team\'s testing cycle.',
        'A new version behaves differently: formats change, confidence changes, edge cases that used to be caught are missed.',
        'Costs rise because volumes grow, prompts get longer, or an agent loops on a hard case and runs up usage.',
        'All the work depends on one provider, so an outage or a policy change stops the process.',
      ],
    },
    { type: 'h2', text: 'Keep a test set of real cases' },
    {
      type: 'p',
      text: 'The single most useful protection is a set of real, anonymized cases from the process with known correct answers: invoices with the right coding, reconciliations with the right matches, the awkward exceptions. Any change of model, prompt or provider runs against this set before it reaches production. Without it, a model change is a guess.',
    },
    { type: 'h2', text: 'Separate the workflow from the model' },
    {
      type: 'p',
      text: 'The instructions, the business rules, the connections to the ERP and the approval steps belong to the workflow and to the client. The model is a component that can be replaced. Build so that changing the model is a setting and a test run, not a rebuild. This also keeps the option of running an open-weight model in the client\'s own environment for sensitive work, alongside a commercial model for other tasks.',
    },
    { type: 'h2', text: 'Forecast and cap the running cost' },
    {
      type: 'p',
      text: 'Finance teams are asked to budget AI costs before anyone knows the volumes. A workable approach:',
    },
    {
      type: 'checklist',
      items: [
        'Measure cost per transaction during testing, on the real test set, not on a vendor\'s example.',
        'Multiply by expected volumes, including month-end and year-end peaks.',
        'Set a monthly spending cap and alerts well below it.',
        'Limit how many attempts an agent can make on a single case before it hands the case to a person.',
        'Report cost per transaction monthly next to the business measure it supports.',
      ],
    },
    {
      type: 'p',
      text: 'Cost per transaction is the number to watch. Total spend rising because volume rose is fine. Cost per transaction rising without a reason is a problem to look into.',
    },
    { type: 'h2', text: 'Decide in advance when to switch' },
    {
      type: 'p',
      text: 'Write down what would justify a change: a retirement notice, a set drop in accuracy on the test set, a set cost increase, or a new model that does better on the test set at equal or lower cost. Then decide who approves the switch and how it is tested and rolled back. A written policy turns a stressful decision into a routine one.',
    },
    {
      type: 'table',
      head: ['Trigger', 'Response'],
      rows: [
        ['Provider announces retirement', 'Run the test set on candidate replacements; switch before the retirement date.'],
        ['Accuracy on the test set falls', 'Investigate the cause; adjust instructions or switch model; retest.'],
        ['Cost per transaction rises', 'Check volumes, prompt length and agent loops first; then compare models.'],
        ['A better model is published', 'Test it; switch only if it is better on your cases, not on general benchmarks.'],
      ],
    },
    {
      type: 'p',
      text: 'Firmcraft publishes a quarterly review of AI models for finance and accounting work, built on published evaluations. It is one input to this decision. Your own test set is the deciding one. See [Model review, December 2026](/resources/insights/model-review-2026-12).',
    },
  ],
  related: [
    { href: '/resources/insights/model-review-2026-12', label: 'Model review, December 2026' },
    { href: '/managed-ai-services', label: 'Managed AI services' },
    { href: '/sovereignty', label: 'Data sovereignty' },
  ],
}
