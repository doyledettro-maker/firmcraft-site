/**
 * Existing firmcraft.ai pages listed under Resources > Guides. They keep their
 * own URLs (already indexed); Guides links to them rather than moving them.
 */
export const EXISTING_GUIDES: { href: string; title: string; description: string }[] = [
  {
    href: '/how-we-work',
    title: 'How Firmcraft works',
    description:
      'The stages of an engagement: discovery, process redesign, implementation, training and evaluation, and ongoing support.',
  },
  {
    href: '/diagnostic',
    title: 'The Diagnostic',
    description:
      'How every engagement starts: measuring the current process and agreeing the baseline the work is judged against.',
  },
  {
    href: '/sovereignty',
    title: 'Data sovereignty',
    description: 'How client data is handled, what runs inside the client’s own environment, and how those decisions are made.',
  },
  {
    href: '/managed-ai-services',
    title: 'Managed AI services',
    description:
      'What ongoing support covers: the models, the harness that connects them to the client’s systems, and the context they work from.',
  },
  {
    href: '/ai-implementation-options',
    title: 'Managed AI partner, agency, or in-house team',
    description:
      'How the three ways of implementing AI compare, when each one fits, and what to ask before choosing.',
  },
]
