// Structured data shared across pages. The Organization node lives in Layout.astro (@id below).
const ORG = { '@id': 'https://aether8.ai/#organization' };
const SITE = 'https://aether8.ai';

export function productSchema(name: string, slug: string, description: string) {
  const url = `${SITE}/${slug}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${url}#product`,
      name,
      description,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      publisher: ORG,
      provider: ORG,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Aether8', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
  ];
}

export function serviceCatalogSchema(services: { name: string; body: string }[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      '@id': `${SITE}/#services`,
      name: 'Aether8 AI services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.body, provider: ORG, areaServed: 'CA' },
      })),
    },
  ];
}
