import { site } from '../site.config';
import { closing } from '../content/closing';

/** Email, LinkedIn and the resume, as one list. Used by every variant outside the full page. */
export function ContactLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`contact-links ${className}`}>
      <li>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>
        <a href={site.linkedin.url} rel="noopener noreferrer">
          {closing.linkedinLabel}
        </a>
      </li>
      <li>
        <a href={site.resume.href} download>
          {site.resume.label}
        </a>
      </li>
    </ul>
  );
}
