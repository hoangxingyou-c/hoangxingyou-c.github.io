import type { ProjectEntry } from './types';

// "Projects and tools": work projects, plus personal apps that are on GitHub and Offerpath (his choice, 2026-11-27).
// No links: every repository is private.

export const projectsIntro = {
  heading: 'Projects and tools',
  lede: 'What I have built and am building, and the tools each one runs on.',
  work: 'At Microsoft Advertising',
  personal: 'On my own time',
};

/** Public entries. Entries flagged not public live in projects.private.ts, which no page imports, so they never reach the build. */
export const allProjects: ProjectEntry[] = [
  {
    id: 'triage-agent',
    name: 'Release triage agent',
    where: 'work',
    status: 'Working',
    public: true,
    line: 'Saves 8 on-call engineers 2 to 3 hours a day of reading release telemetry by hand.',
    tools: ['LLM agents', 'MCP tool calling', 'Prompts', 'LLM evaluation'],
    story: 'triage-agent',
  },
  {
    id: 'agent-skills',
    name: 'Editor entity agent skills',
    where: 'work',
    status: 'Working',
    public: true,
    line: 'Lets the team build a new Editor entity, data layer to UI, in 3 days instead of 3 weeks.',
    tools: ['Claude Code', 'GitHub Copilot', 'React', 'TypeScript', 'C#', '.NET Framework'],
    story: 'agent-skills',
  },
  {
    id: 'monorepo',
    name: 'Editor monorepo',
    where: 'work',
    status: 'Working',
    public: true,
    line: 'Put 100+ packages in one repository, so build tool updates happen once, with 1 day of team downtime.',
    tools: ['pnpm', 'Webpack', 'BuildXL', 'Jest', 'React Testing Library', 'Azure DevOps CI/CD'],
    story: 'monorepo',
  },
  {
    id: 'lifetime-budget',
    name: 'Lifetime budget campaigns',
    where: 'work',
    status: 'Working',
    public: true,
    line: 'Gave advertisers a new campaign type on desktop, web and API, launched on schedule and ramped to all users.',
    tools: ['Cross-team launch', 'Piloted rollout', 'Usage monitoring'],
    story: 'lifetime-budget',
  },
  {
    id: 'mobile-app',
    name: 'Microsoft Advertising mobile app',
    where: 'work',
    status: 'Retired',
    public: true,
    line: 'Served 1,000+ active advertisers on iOS and Android, then moved 99% of them over when it was retired.',
    tools: ['React Native', 'C#', '.NET', 'Azure'],
    story: 'mobile-app',
  },
  {
    id: 'offerpath',
    name: 'Offerpath',
    where: 'personal',
    status: 'In progress',
    public: true,
    line: 'Finds open roles on public job boards, ranks them against a skills profile and tracks every application, all on your own machine.',
    tools: ['React', 'TypeScript', 'Material UI', 'TanStack Query', 'Fastify', 'Node.js', 'SQLite'],
  },
  {
    id: 'personal-site',
    name: 'This site',
    where: 'personal',
    status: 'In progress',
    public: true,
    line: 'A portfolio with no trackers and no third-party requests, in light and dark, that stays still for people who turn motion off.',
    tools: ['React', 'TypeScript', 'Vite', 'CSS', 'SVG'],
  },
  // Source: resume-job-toolkit/scripts/browser-sweep/companies.mjs (header) and scripts/companies_page.py (docstring).
  {
    id: 'careers-check',
    name: 'Careers check page',
    where: 'personal',
    status: 'Working',
    public: true,
    line: 'Visits the careers page of each local company, notes any software roles listed there and puts the results in one searchable page that keeps your notes in your own browser.',
    tools: ['Node.js', 'Playwright', 'Python', 'HTML', 'JavaScript'],
  },
  // Source: resume-job-toolkit/scripts/build_from_bank.py (docstring) and resume-job-toolkit/resume-web/package.json.
  {
    id: 'resume-builder',
    name: 'Resume builder',
    where: 'personal',
    status: 'Working',
    public: true,
    line: 'Builds a one-page resume for each job posting from a bank of written bullets, and refuses to print anything outside the bank or longer than one page.',
    tools: ['Python', 'LaTeX', 'React', 'TypeScript', 'Material UI', 'Vite'],
  },
  {
    id: 'exit-signs',
    name: 'Emergency exit sign templates',
    where: 'personal',
    status: 'Finished',
    public: true,
    line: 'Gives a family health clinic ten printable emergency exit signs, with versions for wheelchair users, parents with children and people who walk with a cane.',
    tools: ['SVG', 'ISO 7010 sign conventions'],
  },
  // Source: Grind75/README.md and Grind75/PATTERN_RECOGNITION_GUIDE.md.
  {
    id: 'grind-75',
    name: 'Grind 75',
    where: 'personal',
    status: 'In progress',
    public: true,
    line: 'Works through the Grind 75 list of coding interview problems in JavaScript, with a guide for spotting which pattern each problem needs.',
    tools: ['JavaScript', 'Data structures', 'Algorithms'],
  },
];

/** What every design shows: entries flagged not public never reach a page. */
export const projects = allProjects.filter((p) => p.public);

export const workProjects = projects.filter((p) => p.where === 'work');
export const personalProjects = projects.filter((p) => p.where === 'personal');
