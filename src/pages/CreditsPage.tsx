import { Link } from 'react-router-dom';
import { HERO } from '../data/heroContent';
import { PHOTO_CREDITS } from '../data/siteContent';
import { usePageMeta } from '../lib/usePageMeta';
import './support/support.css';

/** /credits — attribution for third-party photos (linked from the footer). Add new credits in siteContent.ts. */
export default function CreditsPage() {
  usePageMeta({
    title: 'Image credits | TierraTrace',
    description: 'Attribution and licences for third-party photographs used on the TierraTrace website.',
    path: '/credits',
  });
  const credits = HERO.background.credit ? [...PHOTO_CREDITS, HERO.background.credit] : PHOTO_CREDITS;
  return (
    <div className="st">
      <article className="st-legal sx">
        <nav aria-label="Breadcrumb" className="st-crumbs">
          <Link to="/">Home</Link> <span aria-hidden>/</span> <span aria-current="page">Image credits</span>
        </nav>
        <h1 className="st-art-title">Image credits</h1>
        <p className="st-lead">
          The photographs below are used under Creative Commons licences. Each credit links to the original and its licence.
        </p>
        <div className="st-prose">
          <ul>
            {credits.map((c) => (
              <li key={c.href}>
                <a href={c.href} target="_blank" rel="noopener noreferrer">
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
