import { ACTIVE_PACKAGE, PACKAGE_INFO, SITE_URL } from '../config/site';
import { PAGE_META, SITE_TEXT } from '../data/content';

export function buildPageTitle(pageName: string): string {
  const ribbonLabel = PACKAGE_INFO[ACTIVE_PACKAGE].ribbonLabel;
  return `${pageName} | ${SITE_TEXT.schoolName} (${ribbonLabel})`;
}

export function buildCanonicalUrl(path: string, baseUrl: string = SITE_URL): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (normalizedPath === '/') {
    return `${normalizedBase}/`;
  }
  return `${normalizedBase}${normalizedPath.replace(/\/+$/, '')}`;
}

export function buildEducationalOrganizationJsonLd(
  baseUrl: string = SITE_URL,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_TEXT.schoolName,
    description: PAGE_META.beranda.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pekalongan',
      addressRegion: 'Jawa Tengah',
      addressCountry: 'ID',
    },
    url: buildCanonicalUrl('/', baseUrl),
  };
}
