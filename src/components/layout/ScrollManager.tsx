import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * New page → start at the top. `/contact?s=pilot` → scroll to that section once it exists (routes load
 * lazily, so the target may not be in the DOM yet; give up after ~3 s).
 */
export function ScrollManager() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const target = new URLSearchParams(search).get('s');
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    let tries = 0;
    const id = window.setInterval(() => {
      const el = document.getElementById(target);
      if (el || ++tries > 40) {
        window.clearInterval(id);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 75);
    return () => window.clearInterval(id);
  }, [pathname, search]);
  return null;
}
