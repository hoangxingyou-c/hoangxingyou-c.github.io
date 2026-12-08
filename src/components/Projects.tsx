import { projects, projectsIntro, showProjects } from '../content/projects';
import type { ProjectEntry } from '../content/types';

/** One project: name, status, the line on what it does for people, and its tools as a compact list. */
export function ProjectItem({ p }: { p: ProjectEntry }) {
  return (
    <li className="proj">
      <h4>
        {p.href ? <a href={p.href}>{p.name}</a> : p.name}
        <span className="proj-status">{p.status}</span>
      </h4>
      <p>{p.line}</p>
      <ul className="tools" aria-label={`Tools for ${p.name}`}>
        {p.tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </li>
  );
}

/** Projects grouped by where they were built. `skip` leaves out entries shown elsewhere on the page. */
export function ProjectGroups({ skip = [] }: { skip?: string[] }) {
  const groups = [
    { key: 'personal', title: projectsIntro.personal },
    { key: 'work', title: projectsIntro.work },
  ] as const;
  return (
    <div className="proj-groups">
      {groups.map((g) => {
        const items = projects.filter((p) => p.where === g.key && !skip.includes(p.id));
        if (!items.length) return null;
        return (
          <div key={g.key} className="proj-group">
            <h3 className="label">{g.title}</h3>
            <ul className="proj-list">
              {items.map((p) => (
                <ProjectItem key={p.id} p={p} />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/** The section on its own, for the variants that do not use the full page's numbered sections. */
export function ProjectsBlock({ className = '' }: { className?: string }) {
  if (!showProjects) return null;
  return (
    <section className={`wrap projects-block ${className}`} id="projects" aria-labelledby="projects-h">
      <h2 id="projects-h" className="label">
        {projectsIntro.heading}
      </h2>
      <ProjectGroups />
    </section>
  );
}
