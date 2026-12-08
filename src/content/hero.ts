import type { Proof } from './types';

export const hero = {
  eyebrow: 'AI-first software engineer',
  statement: ['I ship products end to end.', 'Every feature starts AI-first.'],
  lede:
    'Software Engineer II at Microsoft Advertising, with 7 years of end-to-end work: React and TypeScript front ends, C# and .NET back ends, and the CI/CD pipelines and build tooling around them. I work remotely from Edmonton, Alberta.',
  proofs: [
    {
      value: '2 to 3 hours a day',
      label: 'of manual triage saved for 8 on-call engineers by an LLM agent I designed and run',
    },
    {
      value: '3 weeks to 3 days',
      label: 'to build a new entity from data layer to UI, with agent skills I wrote',
    },
    {
      value: '100+ packages',
      label: 'moved into one monorepo with 1 day of team downtime',
    },
  ] satisfies Proof[],
  actions: { work: 'See the work', contact: 'Get in touch' },
};
