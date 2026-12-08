import type { Story } from './types';

export const storiesIntro = {
  heading: 'Selected work',
  lede: 'Five things I owned from the first decision to the result. All of it is at Microsoft Advertising.',
};

export const stories: Story[] = [
  {
    id: 'triage-agent',
    kicker: 'Production LLM agent',
    title: 'An agent that triages daily release failures',
    outcome: {
      value: '2 to 3 hours a day',
      label: 'of manual work saved for 8 on-call engineers',
    },
    body: [
      'Before each daily release review, the engineer on call spent hours reading telemetry by hand to work out which failures mattered. The team talked about how much that hurt, and I volunteered to build something better.',
      'It is an agentic LLM system that runs in production. The model follows a structured list of steps and calls telemetry and database tools itself through MCP servers. It classifies each failure across reliability, performance and crash signals, recognizes failures that were already reported so no duplicate work items get opened, and drafts the release readiness report that goes to managers for approval.',
      'It did not triage the way I expected at first. I tuned it through my own two-week on-call shift: every classification was checked against the raw telemetry and database records, and each miss went back into the prompt. Then I ran a team session and set the follow-up procedure, so all 8 engineers on the rotation use it the same way.',
    ],
    aside:
      'What I would change: I would bring the other on-call engineers in earlier, while I was still building it.',
    stack: ['LLM agents', 'MCP tool calling', 'Prompts', 'LLM evaluation'],
    figure: 'agent',
    figureAlt:
      'Flow diagram. Telemetry tools and database tools feed an agent through MCP servers. The agent classifies each failure as reliability, performance or crash. Each classification is verified against the raw records, and misses loop back to refine the prompt. The output is a release readiness report.',
    figureCaption:
      'The loop. The model calls the tools itself, and nothing it concludes is trusted until it is checked against the raw records.',
  },
  {
    id: 'agent-skills',
    kicker: 'Agent skills',
    title: 'Agent skills that build a new Editor entity end to end',
    outcome: {
      value: '3 weeks to 3 days',
      label: 'for one entity, from data layer to UI',
    },
    body: [
      'Microsoft Advertising Editor is the desktop app agencies and large advertisers use to manage campaigns in bulk. A new entity in it runs from the data layer through the C# back end to the React and TypeScript front end.',
      'I built agent skills for Claude Code and GitHub Copilot that generate both the production code and the test code for a new entity, with the important edge cases captured. Work that would take about 3 weeks took 3 days.',
      'The same habit runs through my day. Reusable skills handle pull request and work item creation, app builds and watching the pre-check-in gates. I review every change before it goes in.',
    ],
    stack: ['Claude Code', 'GitHub Copilot', 'React', 'TypeScript', 'C#', '.NET Framework'],
    figure: 'strata',
    figureAlt:
      'Diagram of four stacked layers: data layer, back end in C#, front end in React and TypeScript, and UI. One line runs through all four, marking what the agent skills generate in one pass: production code, test code and edge cases.',
    figureCaption: 'One pass through every layer, with production code and tests generated together.',
  },
  {
    id: 'monorepo',
    kicker: 'Build and infrastructure',
    title: '100+ packages into one monorepo, in one move',
    outcome: {
      value: '1 day',
      label: 'of downtime for a team of 8, and no other team affected',
    },
    body: [
      'The desktop app lived in its own repository and its packages had drifted more than 2 years behind the ads platform it shares components with. Every build tool update had to be done twice, and upstream changes kept breaking the desktop side.',
      'I planned the move over three months and then did it in one go: more than 100 packages into the ads platform monorepo, npm to pnpm, Webpack 4 to 5, and the build and every pipeline from CloudBuild to BuildXL. The new pipelines ran alongside the old ones until they produced the same results, so the daily gates never stopped.',
      'About 1,000 Enzyme tests moved to React Testing Library along the way. I did that with Claude, encoding the rules and patterns from the existing tests into a reusable agent skill, and behavior and code coverage were preserved.',
      'All 8 engineers switched over with 1 day of downtime, using onboarding documentation I wrote. Each update is now made once, and I own the merge gate the desktop and web teams share.',
    ],
    stack: ['pnpm', 'Webpack', 'BuildXL', 'Jest', 'React Testing Library', 'Azure DevOps CI/CD'],
    figure: 'confluence',
    figureAlt:
      'Diagram of more than one hundred thin lines, the desktop app packages, running apart from a main channel labelled ads platform monorepo and then joining it at a single point marked one cutover, 1 day of team downtime. Before the join: npm, Webpack 4, Enzyme, CloudBuild. After: pnpm, Webpack 5, React Testing Library, BuildXL.',
    figureCaption: 'Each thin line is a package. They join the main channel at one point, because the move was prepared and then done in one go.',
  },
  {
    id: 'lifetime-budget',
    kicker: 'Feature ownership',
    title: 'Lifetime budget campaigns on desktop, web and API',
    outcome: {
      value: 'On schedule',
      label: 'then piloted and ramped to all users',
    },
    body: [
      'I owned the lifetime budget campaign type end to end. That meant working with the ads platform team, the API team and product managers to design how it would work on all three platforms.',
      'It was delivered on schedule. I then ran a piloted rollout to all users, watching usage with the product manager to find errors and differences between platforms through the pilot and the ramp.',
    ],
    stack: ['Cross-team launch', 'Piloted rollout', 'Usage monitoring'],
    figure: 'launch',
    figureAlt:
      'Diagram of three lines labelled desktop, web and API meeting at one point marked delivered on schedule, continuing as a narrow channel marked pilot and then widening to all users.',
    figureCaption: 'Three platforms, one date, then a narrow pilot before the full ramp.',
  },
  {
    id: 'mobile-app',
    kicker: 'Product lifecycle',
    title: 'A mobile app from first build to retirement',
    outcome: {
      value: '99% moved',
      label: 'when the app was retired, with fewer than 5 complaints',
    },
    body: [
      'I built and owned the Microsoft Advertising mobile app for 1,000+ active advertisers: the React Native client for iOS and Android, and the C# back end that authenticates users and integrates with the Ads API.',
      'I was its on-call owner. Server availability stayed above 99% and login above 95%, and I traced every drop to its root cause.',
      'When the app was retired, I owned that too. Its last version signed users out and pointed them to the existing web app by a set date, and afterward I decommissioned the back end and its Azure resources.',
    ],
    stack: ['React Native', 'C#', '.NET', 'Azure'],
    figure: 'lifecycle',
    figureAlt:
      'Diagram of one line in three stages. Build, 2022 to 2023: React Native client and C# back end. Operate: server availability above 99 percent, login above 95 percent. Retire, 2025 to 2026: the line bends down and joins a second line labelled existing web app, with 99 percent of users moved.',
    figureCaption: 'One owner for the whole line: build it, keep it healthy, and close it down without losing the users.',
  },
];
