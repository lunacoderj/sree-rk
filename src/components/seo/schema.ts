import { BUSINESS } from '../../data/business';
import { SERVICES } from '../../data/services';
import type { FaqItem } from '../../data/faqs';

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS.name,
    description:
      'Budget-friendly mobile repair services in Tagarapuvalasa, Visakhapatnam by an Android-certified technician with over 5 years of experience and advanced repair equipment.',
    url: BUSINESS.siteUrl,
    telephone: `+91${BUSINESS.phoneDisplay}`,
    image: `${BUSINESS.siteUrl}${BUSINESS.ogImage}`,
    priceRange: '₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.area,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    areaServed: [
      { '@type': 'Place', name: 'Tagarapuvalasa' },
      { '@type': 'City', name: 'Visakhapatnam' },
    ],
    hasMap: BUSINESS.mapsSearchUrl,
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BUSINESS.siteUrl}${item.path}`,
    })),
  };
}

export function buildServicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mobile Repair Services',
    itemListElement: SERVICES.map((service, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.shortDescription,
        areaServed: 'Tagarapuvalasa, Visakhapatnam',
        provider: {
          '@type': 'LocalBusiness',
          name: BUSINESS.name,
          telephone: `+91${BUSINESS.phoneDisplay}`,
        },
      },
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
