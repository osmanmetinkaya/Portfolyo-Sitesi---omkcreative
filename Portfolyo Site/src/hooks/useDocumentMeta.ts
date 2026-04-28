import { useEffect } from 'react';

interface DocumentMeta {
  title: string;
  description?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
}

const upsertMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export function useDocumentMeta({ title, description, ogImage, ogType = 'website' }: DocumentMeta) {
  useEffect(() => {
    document.title = title;
    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', window.location.href);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', ogImage ? 'summary_large_image' : 'summary');
    if (ogImage) {
      const absolute = ogImage.startsWith('http') ? ogImage : window.location.origin + ogImage;
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', absolute);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absolute);
    }
  }, [title, description, ogImage, ogType]);
}
