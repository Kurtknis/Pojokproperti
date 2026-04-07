import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMetaForPath } from '../config/seo';

/**
 * Sets document title and meta description per route for SEO.
 * Renders nothing.
 */
export default function PageMeta() {
  const { pathname } = useLocation();
  const { title, description } = getMetaForPath(pathname);

  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
  }, [title, description]);

  return null;
}
