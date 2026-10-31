import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../../lib/usePageMeta';
import './support.css';

/** Shown for unknown site, Help, Docs or legal URLs; marked noindex. `back="/"` is the site-wide 404. */
export function NotFoundPanel({ area, back }: { area: string; back: string }) {
  const site = back === '/';
  usePageMeta({
    title: site ? 'Page not found | TierraTrace' : `Page not found | TierraTrace ${area}`,
    description: site ? 'This page does not exist.' : `This ${area} page does not exist.`,
    path: back,
    noindex: true,
  });
  return (
    <div className="st">
      <section className="st-404 sx">
        <p className="st-kicker">404</p>
        <h1 className="st-art-title">We couldn’t find that page.</h1>
        <p className="st-lead">It may have moved, or the link may be mistyped.</p>
        <div className="st-actions">
          <Link to={back} className="st-btn">
            Back to {site ? 'home' : area} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {site && (
            <Link to="/contact" className="st-btn st-btn--ghost">
              Contact
            </Link>
          )}
          <Link to={site ? '/help' : '/support'} className="st-btn st-btn--ghost">
            {site ? 'Help Center' : 'Support'}
          </Link>
        </div>
      </section>
    </div>
  );
}
