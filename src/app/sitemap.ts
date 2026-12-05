import type { MetadataRoute } from 'next';

import { SITE } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/drivers/', '/help/', '/terms/', '/drive/'];
  return pages.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
