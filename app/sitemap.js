import { SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const now = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/tresci/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
