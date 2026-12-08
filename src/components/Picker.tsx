import { look, motion, version, variantHref, type Look, type Motion, type Version } from '../lib/variant';

// Review-only switcher, shown when the URL has ?pick=1.
const options: { label: string; v: Version; look: Look; motion?: Motion }[] = [
  { label: 'Full (front page)', v: 'full', look: 'default' },
  { label: 'Short', v: 'short', look: 'default' },
  { label: 'Short + motion', v: 'short', look: 'default', motion: 'subtle' },
  { label: 'Work first', v: 'work-first', look: 'default' },
  { label: 'Card', v: 'card', look: 'default' },
  { label: 'Cases', v: 'cases', look: 'default' },
  { label: 'Story', v: 'story', look: 'default' },
  { label: 'Gallery', v: 'gallery', look: 'default' },
  { label: 'Studio', v: 'studio', look: 'default' },
  { label: 'Paper', v: 'full', look: 'paper' },
  { label: 'Terminal', v: 'full', look: 'terminal' },
];

export function Picker() {
  return (
    <nav className="picker" aria-label="Page variants">
      <ul>
        {options.map((o) => {
          const m = o.motion ?? 'none';
          const current = (o.look === 'terminal' ? true : o.v === version) && o.look === look && m === motion;
          return (
            <li key={o.label}>
              <a href={variantHref({ v: o.v, look: o.look, motion: m })} aria-current={current ? 'page' : undefined}>
                {o.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
