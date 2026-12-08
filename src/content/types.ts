export type FigureId = 'agent' | 'strata' | 'confluence' | 'launch' | 'lifecycle';

export interface Proof {
  value: string;
  label: string;
}

export interface Story {
  id: string;
  kicker: string;
  title: string;
  /** The outcome, shown large. */
  outcome: { value: string; label: string };
  body: string[];
  /** A short aside in his own words, shown after the body. */
  aside?: string;
  stack: string[];
  figure: FigureId;
  figureAlt: string;
  figureCaption: string;
}

export interface Principle {
  title: string;
  body: string;
}

export interface PathEntry {
  dates: string;
  role: string;
  org: string;
  place?: string;
  summary: string;
  kind: 'work' | 'school';
}

export interface Project {
  name: string;
  status: string;
  line: string;
  body: string;
  steps: { label: string; detail: string }[];
  stack: string[];
}

/** One entry in "Projects and tools". Every entry names the folder or document it was written from. */
export interface ProjectEntry {
  id: string;
  name: string;
  /** Where it was built: at work, or on his own time. */
  where: 'work' | 'personal';
  status: 'Working' | 'In progress' | 'Finished' | 'Retired';
  /** False keeps the entry off every design. */
  public: boolean;
  /** One line on what it does for a person or a team. */
  line: string;
  tools: string[];
  /** The case study on the full page, when there is one. */
  story?: string;
  /** Only set when a public repository is confirmed to exist. */
  href?: string;
}
