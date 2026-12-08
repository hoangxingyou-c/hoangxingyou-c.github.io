import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { River } from './components/River';
import { Stories } from './components/Stories';
import { Practice } from './components/Practice';
import { PathSection, ProjectSection } from './components/PathSection';
import { showProjects } from './content/projects';
import { Closing, Ground, Horizon } from './components/Closing';
import { Short } from './components/Short';
import { Picker } from './components/Picker';
import { Card } from './components/Card';
import { Cases } from './components/Cases';
import { Story } from './components/Story';
import { Gallery } from './components/Gallery';
import { Terminal } from './components/Terminal';
import { Studio } from './components/Studio';
import { look, motion, pick, variantHref, version } from './lib/variant';

// The stations marked along the river, in page order. Each matches a data-station attribute.
const stations = [
  { id: 'work', label: '01' },
  { id: 'practice', label: '02' },
  { id: 'path', label: '03' },
  ...(showProjects ? [{ id: 'now', label: '04' }] : []),
  { id: 'next', label: showProjects ? '05' : '04' },
];

// In the short version the section links lead to the full page.
const shortLinks = [
  { href: variantHref({ v: 'full', hash: '#work' }), label: 'Work' },
  { href: variantHref({ v: 'full', hash: '#practice' }), label: 'Approach' },
  { href: variantHref({ v: 'full', hash: '#path' }), label: 'Path' },
  { href: '#contact', label: 'Contact' },
];

const casesLinks = [
  { href: '#triage-agent', label: 'Case studies' },
  ...(showProjects ? [{ href: '#projects', label: 'Projects' }] : []),
  { href: '#contact', label: 'Contact' },
];

const studioLinks = [
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

const galleryLinks = [
  { href: '#room-work-h', label: 'At work' },
  { href: '#room-personal-h', label: 'Own time' },
  { href: '#checklist-h', label: 'Checklist' },
  { href: '#contact', label: 'Contact' },
];

export function App() {
  // The terminal look is a page of its own, whatever the version.
  if (look === 'terminal') {
    return (
      <>
        <Terminal />
        {pick && <Picker />}
      </>
    );
  }
  if (version === 'card' || version === 'cases' || version === 'story' || version === 'gallery' || version === 'studio') {
    const Page = { card: Card, cases: Cases, story: Story, gallery: Gallery, studio: Studio }[version];
    return (
      <>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="page" data-v={version}>
          {version === 'cases' && <Header links={casesLinks} />}
          {version === 'gallery' && <Header links={galleryLinks} />}
          {version === 'studio' && <Header links={studioLinks} />}
          <Page />
        </div>
        {pick && <Picker />}
      </>
    );
  }
  if (version === 'short') {
    return (
      <>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="page" data-v="short" data-motion={motion === 'subtle' ? 'subtle' : undefined}>
          <Header links={shortLinks} />
          <Short />
        </div>
        {pick && <Picker />}
      </>
    );
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="page" data-v={version === 'work-first' ? 'work-first' : undefined}>
        <Header />
        <main id="main">
          <Hero compact={version === 'work-first'} />
          <Stories />
          <Practice />
          <PathSection />
          {showProjects && <ProjectSection />}
          <Closing />
        </main>
        <River stations={stations} />
        <Horizon />
        <Ground />
      </div>
      {pick && <Picker />}
    </>
  );
}
