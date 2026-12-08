import type { Principle } from './types';

export const practice = {
  heading: 'How I work',
  lede: 'Two habits explain most of the results above: AI goes first, and I own what I ship.',
  principles: [
    {
      title: 'Agents do the building. I design how they work.',
      body: 'I build with AI agents across development, testing, integration and documentation. Each one works from skills and designs I write, which live in the repository and are reviewed like code. That setup took building a new entity, from the data layer to the UI, from about 3 weeks to 3 days.',
    },
    {
      title: 'Repeated work becomes a reusable skill.',
      body: 'Repetitive steps get packaged as agent skills: opening pull requests and work items, building the app, watching the gates, creating an entity from the data layer to the UI. I write and use them every day, and they keep the code consistent from one feature to the next.',
    },
    {
      title: 'Nothing an agent produces is taken on trust.',
      body: 'I review every change before it goes in, and the triage agent is checked against raw records. When a new model is released I test it on real team tasks right away to see what improved, and I keep refining prompts and context so the agents make fewer mistakes with fewer tokens.',
    },
    {
      title: 'I lead by owning the work.',
      body: 'I have not managed people. I own everything I write, and I plan the work thoroughly so the date is met. That is how a three-month migration ended in a single cutover for a team of 8. It is also why I own the merge gate two teams share: a failing test is quarantined right away so nobody is blocked, then fixed to restore coverage.',
    },
    {
      title: 'Options before code, numbers after launch.',
      body: 'I bring designers several interaction options before I build one. With product managers I define the telemetry that shows whether a feature is being used. I also write troubleshooting guides so on-call engineers can use new tools without help.',
    },
  ] satisfies Principle[],
  toolbox: {
    heading: 'What I work in',
    groups: [
      {
        label: 'Generative AI',
        items: 'Agentic workflows, MCP tool calling, prompts, LLM evaluation, Claude Code, GitHub Copilot',
      },
      {
        label: 'Front end',
        items: 'React, React Native, TypeScript, JavaScript, Jest, React Testing Library, Webpack',
      },
      {
        label: 'Back end and cloud',
        items: 'C#, .NET, RPC APIs, SQL, Python, Azure, Azure DevOps CI/CD, pnpm, BuildXL',
      },
    ],
  },
};
