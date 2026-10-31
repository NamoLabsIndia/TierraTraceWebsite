import { useEffect } from 'react';

export const SITE_URL = 'https://www.tierratrace.in';

type Meta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: object;
};

/** Sets a <meta> tag and returns a function that puts it back (or removes it if this call created it). */
function setMeta(attr: 'name' | 'property', key: string, value: string): () => void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const prev = el?.content;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
  const node = el;
  return () => (prev === undefined ? node.remove() : (node.content = prev));
}

/**
 * Title, description, canonical, Open Graph and optional JSON-LD for a page. The site uses hash routing,
 * so canonical URLs include the hash route; everything set here is restored when the page unmounts, so the
 * defaults in index.html come back.
 */
export function usePageMeta({ title, description, path, image, noindex, jsonLd }: Meta) {
  useEffect(() => {
    const prevTitle = document.title;
    const url = `${SITE_URL}/#${path}`;
    document.title = title;
    const undo = [
      setMeta('name', 'description', description),
      setMeta('property', 'og:title', title),
      setMeta('property', 'og:description', description),
      setMeta('property', 'og:url', url),
      setMeta('property', 'og:type', jsonLd ? 'article' : 'website'),
    ];
    if (image) undo.push(setMeta('property', 'og:image', new URL(image, window.location.origin).href));
    if (noindex) undo.push(setMeta('name', 'robots', 'noindex'));
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdLink = !link;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      document.title = prevTitle;
      undo.forEach((fn) => fn());
      if (createdLink) link?.remove();
      script?.remove();
    };
  }, [title, description, path, image, noindex, jsonLd]);
}
