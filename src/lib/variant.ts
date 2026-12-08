// Review switches read from the URL. With no parameters the page is the default layout (defaultVersion below).
//   ?v=full           the original detailed layout: hero, case studies, approach, path, contact
//   ?v=short          hero stats, one line per case study, projects, contact links
//   ?v=short&motion=subtle  the same, with a fade on section entry and hover states (off with reduced motion)
//   ?v=work-first     case studies first, the hero reduced to a small band
//   ?v=card           everything on one screen: name, one line, three pieces of work, contact
//   ?v=cases          long form: each main project as a case study (situation, what I did, result)
//   ?v=story          a scroll story: sections reveal in turn, with a reading progress bar
//   ?v=studio         the gallery's content as an editorial index: name and one line first, then every project in order
//   ?v=gallery        the projects as framed pieces in two rooms, with placards and an exhibition checklist (&demo=1 adds sample pieces)
//   ?look=paper       white, navy accent, Helvetica Neue, as on the resume (combines with v)
//   ?look=terminal    plain text in monospace with command-style navigation (replaces v)
//   ?pick=1           shows the variant switcher

export type Version = 'full' | 'short' | 'work-first' | 'card' | 'cases' | 'story' | 'gallery' | 'studio';
export type Look = 'default' | 'paper' | 'terminal';
export type Motion = 'none' | 'subtle';

const versions: Version[] = ['full', 'short', 'work-first', 'card', 'cases', 'story', 'gallery', 'studio'];

/** The layout shown when the address names none. */
export const defaultVersion: Version = 'full';
const params = new URLSearchParams(window.location.search);
const v = params.get('v') as Version | null;
const l = params.get('look');

// The paper and terminal looks were drawn for the full layout, so a look with no layout named opens that one.
const unnamed: Version = l === 'paper' || l === 'terminal' ? 'full' : defaultVersion;
export const version: Version = v && versions.includes(v) ? v : unnamed;
export const look: Look = l === 'paper' || l === 'terminal' ? l : 'default';
export const motion: Motion = params.get('motion') === 'subtle' ? 'subtle' : 'none';
export const pick = params.get('pick') === '1';
export const demo = params.get('demo') === '1';

/** A link to another variant that keeps the current look and switcher. */
export function variantHref(next: { v?: Version; look?: Look; motion?: Motion; hash?: string }): string {
  const p = new URLSearchParams();
  const nv = next.v ?? version;
  const nl = next.look ?? look;
  const nm = next.motion ?? (next.v ? 'none' : motion);
  if (nv !== defaultVersion || nl !== 'default' || next.hash) p.set('v', nv);
  if (nm === 'subtle') p.set('motion', 'subtle');
  if (nl !== 'default') p.set('look', nl);
  if (pick) p.set('pick', '1');
  if (demo) p.set('demo', '1');
  const q = p.toString();
  return `${window.location.pathname}${q ? `?${q}` : ''}${next.hash ?? ''}`;
}
