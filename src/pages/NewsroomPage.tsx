import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import './support/support.css';

/** /newsroom — placeholder until there is news to publish; noindex so it stays out of search. */
export default function NewsroomPage() {
  usePageMeta({
    title: 'Newsroom | TierraTrace',
    description: 'The TierraTrace newsroom is coming soon.',
    path: '/newsroom',
    noindex: true,
  });
  return (
    <div className="st">
      <section className="st-404 sx">
        <p className="st-kicker">Newsroom</p>
        <h1 className="st-art-title">Coming soon.</h1>
        <p className="st-lead">Product news and announcements will be published here.</p>
        <div className="st-actions">
          <Link to="/" className="st-btn">
            Back to home <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link to="/contact" className="st-btn st-btn--ghost">
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
