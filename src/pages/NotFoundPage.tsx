import { NotFoundPanel } from './support/NotFoundPanel';

/** Any URL the router doesn't know — shown instead of silently sending visitors home. */
export default function NotFoundPage() {
  return <NotFoundPanel area="TierraTrace" back="/" />;
}
