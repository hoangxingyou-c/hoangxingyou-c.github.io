import { useRef, useState } from 'react';
import { site } from '../site.config';
import { useFrame } from '../lib/hooks';

const defaultLinks = [
  { href: '#work', label: 'Work' },
  { href: '#practice', label: 'Approach' },
  { href: '#path', label: 'Path' },
  { href: '#contact', label: 'Contact' },
];

function currentTheme(): 'light' | 'dark' {
  const set = document.documentElement.dataset.theme;
  if (set === 'light' || set === 'dark') return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function Header({ links = defaultLinks }: { links?: { href: string; label: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState(currentTheme);

  useFrame(() => {
    if (ref.current) ref.current.dataset.solid = String(window.scrollY > 24);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* not saved; still applied for this visit */
    }
    setTheme(next);
  };

  return (
    <header className="top" ref={ref}>
      <div className="wrap">
        <a className="brand" href="#top">
          {site.name}
        </a>
        <nav aria-label="Sections">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="theme" type="button" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {theme === 'dark' ? (
              <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <circle cx="9" cy="9" r="3.4" />
                <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4" />
              </g>
            ) : (
              <path d="M14.8 11.2A6.4 6.4 0 0 1 6.8 3.2a6.4 6.4 0 1 0 8 8Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            )}
          </svg>
        </button>
        <a className="btn small" href={site.resume.href} download>
          {site.resume.label}
        </a>
      </div>
    </header>
  );
}
