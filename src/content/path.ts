import type { PathEntry, Project } from './types';

export const path = {
  heading: 'The path so far',
  lede: 'Roles and dates, most recent first.',
  entries: [
    {
      dates: 'Aug 2024 to present',
      role: 'Software Engineer II',
      org: 'Microsoft Advertising',
      place: 'Redmond, WA',
      summary:
        'LLM agents and agent skills, full stack features for Microsoft Advertising Editor in React, TypeScript and C#, the monorepo migration, and the lifetime budget launch.',
      kind: 'work',
    },
    {
      dates: 'Apr 2022 to Aug 2024',
      role: 'Software Engineer',
      org: 'Microsoft Advertising',
      place: 'Redmond, WA',
      summary:
        'Built and owned the mobile app in React Native and C#. Designed a unified media component, with image and video preview per ad placement and in-app cropping, that replaced separate implementations across 5 ad types. Authored CI/CD pipelines as YAML workflows in Azure DevOps.',
      kind: 'work',
    },
    {
      dates: 'Dec 2019 to Apr 2022',
      role: 'Software Developer',
      org: 'mmHg Inc.',
      place: 'Edmonton',
      summary:
        'Led development of a clinical research platform for sensitive health data: a React web app for researchers and a Flutter app for participants, with role-scoped access. Support calls decreased 60%. Expanded Bluetooth device support from 4 to 25+ through reusable Flutter libraries.',
      kind: 'work',
    },
    {
      dates: 'May 2018 to Dec 2018',
      role: 'Technology Strategy: Engineering Co-op',
      org: 'TELUS',
      place: 'Edmonton',
      summary:
        'Built a MEAN stack internal tool with reports, dashboards, a scheduler and ticketing that raised operational efficiency 50%.',
      kind: 'work',
    },
    {
      dates: 'Sep 2014 to Apr 2019',
      role: 'BSc Software Engineering',
      org: 'University of Alberta',
      place: 'Edmonton',
      summary: '',
      kind: 'school',
    },
  ] satisfies PathEntry[],
};

export const project: Project = {
  name: 'Offerpath',
  status: 'In progress',
  line: 'A local-first job search workbench I am building on my own time.',
  body: 'It finds open roles on public company job boards, ranks them against a skills profile, and tracks every application from found to reply. It runs on my own machine: the API binds to 127.0.0.1, there is no telemetry, and personal data never goes into the repository.',
  steps: [
    { label: 'Collect', detail: 'Open roles from public job board APIs' },
    { label: 'Rank', detail: 'Each posting scored against a skills profile' },
    { label: 'Track', detail: 'Every application, from found to reply' },
  ],
  stack: ['React', 'TypeScript', 'Fastify', 'SQLite'],
};
