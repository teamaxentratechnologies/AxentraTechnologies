import React, { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function usePageMeta({ title, description, canonicalPath }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const currentUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${canonicalPath ?? window.location.pathname}`
        : '';

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (currentUrl) {
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);

      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = currentUrl;
    }
  }, [title, description, canonicalPath]);
}

export const PageMeta: React.FC<PageMetaOptions> = ({ title, description, canonicalPath }) => {
  usePageMeta({ title, description, canonicalPath });
  return null;
};
