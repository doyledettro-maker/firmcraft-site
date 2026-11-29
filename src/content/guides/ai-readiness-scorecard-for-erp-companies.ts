import type { BlogPost } from '@/lib/resources'

export const readinessScorecard: BlogPost = {
  section: 'guides',
  draft: true,
  slug: 'ai-readiness-scorecard-for-erp-companies',
  title: 'AI readiness scorecard for companies running an ERP',
  description:
    'Score your company in six areas, from ERP data to controls, in about fifteen minutes, and see which one to fix before starting an AI project.',
  summary:
    'This scorecard rates a company running an ERP in six areas that decide whether an AI project succeeds: data, process documentation, key-person risk, controls, integration and goals. Answer 30 statements, and it shows a score for each area and which one to fix first. Nothing you enter is stored or sent.',
  published: '2026-12-01',
  updated: '2026-12-01',
  topic: 'Readiness',
  keywords: [
    'AI readiness assessment',
    'AI readiness scorecard',
    'ERP AI readiness',
    'is my company ready for AI',
    'AI readiness checklist finance',
  ],
  body: [
    {
      type: 'p',
      text: 'Most AI projects that stall do so for reasons that were visible before they started: the data was not trusted, nobody had written down how the process works, one person held all the knowledge, or nobody agreed what success meant. This scorecard is a way to find those problems first.',
    },
    { type: 'h2', text: 'How to use it' },
    {
      type: 'ol',
      items: [
        'Pick one area of the business, such as finance or order to cash. Scoring the whole company at once hides the differences that matter.',
        'Answer each statement as it is today, not as it is planned. "Partly" means it is true for some of the work or some of the time.',
        'Ideally answer it with two people, for example the controller and the person who runs the ERP, and talk through any statement where you disagree.',
        'Read the result for the lowest area first. That is where to start.',
      ],
    },
    {
      type: 'p',
      text: 'Each statement scores 0, 1 or 2, so each area scores out of 10. Under 4 means fix it before building anything that depends on it. 4 to 7 means workable with targeted fixes. 8 or more means ready. Your answers stay in your browser.',
    },
    { type: 'h2', text: 'The scorecard' },
    {
      type: 'scorecard',
      areas: [
        {
          id: 'data',
          name: 'ERP data',
          statements: [
            'The chart of accounts is consistent across entities and has not been patched with workaround accounts.',
            'Customer, supplier and item master records are largely free of duplicates and have a named owner.',
            'Most journal entries come from the ERP\'s own transactions rather than manual entries uploaded from spreadsheets.',
            'At least two years of transaction history are in the ERP and can be reported on.',
            'Finance trusts the ERP\'s standard reports without reworking them in spreadsheets each month.',
          ],
          fixFirst:
            'Pick the data the first process depends on, usually one master file and its related accounts, and clean that with a rule to keep it clean. Do not wait for a company-wide data project.',
        },
        {
          id: 'process',
          name: 'Process documentation',
          statements: [
            'The process to be improved is written down step by step, including what happens with exceptions.',
            'The business definitions it depends on, such as what counts as revenue or an open order, are written down.',
            'Approval rules and limits are documented and match what happens in practice.',
            'There is a current close calendar or process calendar with owners for each task.',
            'Volume, time per item and error rates for the process are known, at least roughly.',
          ],
          fixFirst:
            'Map the one process you want to change, exceptions included, and write down the definitions it uses. An AI system needs the same written instructions a new hire would.',
        },
        {
          id: 'people',
          name: 'Key-person risk',
          statements: [
            'More than one person can run each critical step of the process.',
            'The person who knows the process best has time set aside to work on the project.',
            'Knowledge about exceptions and workarounds is recorded somewhere other than one person\'s memory.',
            'A named business owner, not only IT, is accountable for the process result.',
            'Staff have used approved AI tools at work and know which tools are allowed.',
          ],
          fixFirst:
            'Name a business owner and protect time for the person who knows the process. Record the exceptions they handle before anything is automated.',
        },
        {
          id: 'controls',
          name: 'Controls',
          statements: [
            'User roles in the ERP follow segregation of duties, and access is reviewed at least once a year.',
            'Changes to the books go through an approval workflow in the ERP.',
            'There is a written policy on which AI tools staff may use and what data they may put into them.',
            'The company knows which AI tools staff already use for work.',
            'Auditors or the finance team have discussed how AI-prepared work would be reviewed.',
          ],
          fixFirst:
            'Write a short AI use policy, take an inventory of the tools staff already use, and confirm the approval workflow any AI-prepared entry will go through. See the controls article linked below.',
        },
        {
          id: 'integration',
          name: 'Integration',
          statements: [
            'The ERP has a supported interface, such as an API or reporting database, that other systems can use.',
            'Data moves between the ERP and other main systems automatically rather than by re-keying or file uploads.',
            'Customizations and extensions to the ERP are documented.',
            'Someone, inside or at a partner, can create a restricted account for a new system to use.',
            'The company has decided where sensitive data may be processed, inside its own environment or with approved providers.',
          ],
          fixFirst:
            'Confirm how a new system would read from and write to the ERP, document the customizations that process depends on, and decide where its data may be processed.',
        },
        {
          id: 'goals',
          name: 'Goals',
          statements: [
            'Leadership has named one or two specific business problems for AI to address, not AI in general.',
            'Each problem has a financial measure, such as cost avoided, cash sooner or errors reduced.',
            'There is agreement on where freed capacity will go: a hire not made, more volume, or revenue work.',
            'A budget exists for the first project, including time from internal staff.',
            'Someone has decided what would make the company stop or change course.',
          ],
          fixFirst:
            'Choose one problem, attach a financial measure to it, and agree in writing where freed capacity will go and what would make you stop. See the article on hours saved linked below.',
        },
      ],
    },
    { type: 'h2', text: 'Reading the result' },
    {
      type: 'p',
      text: 'A low score is not a reason to wait on AI altogether. It tells you where the first weeks of the work should go.',
    },
    {
      type: 'p',
      text: 'The scorecard is a do-it-yourself version of part of the Firmcraft [Diagnostic](/diagnostic), which measures the process itself and produces a baseline and a recommendation. For the controls and goals areas, see [Controls an AI agent needs before it touches the general ledger](/resources/insights/controls-for-ai-agents-in-finance) and [Hours saved are not dollars saved](/resources/insights/hours-saved-are-not-dollars-saved).',
    },
  ],
  related: [
    { href: '/diagnostic', label: 'The Diagnostic' },
    { href: '/resources/insights/using-ai-with-the-data-in-your-erp', label: 'Using AI with the data already in your ERP' },
    { href: '/resources/guides/what-you-should-own-when-an-ai-project-ends', label: 'What you should own when an AI project ends' },
  ],
}
