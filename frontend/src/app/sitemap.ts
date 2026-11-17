import type { MetadataRoute } from 'next';
import { SITE_URL, allPublicPaths } from '@/config/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return allPublicPaths().map(({ path, seo }) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    changeFrequency: 'weekly',
    priority: seo.priority,
  }));
}
