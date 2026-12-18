import { brands, findBrand } from './brands.js';
import { heroMedia } from './editorialMedia.js';
import { siteConfig } from './siteConfig.js';

const image = heroMedia.social;
const configuredUrl = import.meta.env?.VITE_SITE_URL?.trim();

export const siteOrigin = configuredUrl ? new URL(configuredUrl).origin : '';
if (configuredUrl && !/^https?:\/\//u.test(siteOrigin)) {
  throw new Error('VITE_SITE_URL must be an absolute HTTP or HTTPS URL.');
}

const mainPages = {
  '/': {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  '/about': {
    title: 'About KGT Ventures | Indian Venture Group',
    description: 'Learn about the mission, values and shared operating approach of KGT Ventures, an independent Indian parent group based in Ranchi, Jharkhand.',
    image: '/images/kgt-studio-840.webp',
    imageAlt: 'A worktable with textile swatches, packaging studies and traditional biscuits',
  },
  '/brands': {
    title: 'Our Ventures | KGT Ventures',
    description: 'Explore Kavvi Sarees, Nivala Food and upcoming venture Uphaarly, the consumer brands in the KGT Ventures portfolio.',
  },
  '/founder': {
    title: 'Kunal Gupta, Founder & CEO | KGT Ventures',
    description: 'Meet Kunal Gupta, founder of KGT Ventures, and learn about his approach to building Indian consumer brands.',
    image: siteConfig.founder.image,
    imageAlt: 'Kunal Gupta seated at his desk in Ranchi',
    type: 'profile',
  },
  '/contact': {
    title: 'Contact | KGT Ventures',
    description: 'Contact KGT Ventures about distribution, retail, craft partnerships or general questions.',
  },
};

export const publicPaths = [...Object.keys(mainPages), ...brands.map(({ href }) => href)];

export function pageMetadata(pathname) {
  const path = pathname.replace(/\/+$/u, '').toLowerCase() || '/';
  if (Object.hasOwn(mainPages, path)) {
    return { path, image, imageAlt: heroMedia.alt, type: 'website', ...mainPages[path] };
  }

  const id = pathname.match(/^\/brands\/([^/]+)\/?$/iu)?.[1];
  let brand;
  if (id) {
    try { brand = findBrand(decodeURIComponent(id)); } catch { /* Unknown encoded URL. */ }
  }
  if (brand) {
    return {
      path: brand.href,
      title: `${brand.name} | KGT Ventures`,
      description: `${brand.tagline} ${brand.description}`,
      image: brand.image,
      imageAlt: brand.imageAlt,
      type: 'website',
    };
  }

  return {
    title: 'Page not found | KGT Ventures',
    description: 'Browse the KGT Ventures site and explore our consumer brands.',
    noindex: true,
  };
}

export function portfolioSchema(path, origin = siteOrigin) {
  if (!path) return null;
  const organizationId = `${origin}/#organization`;
  const brandEntries = brands.map((brand) => ({
    '@type': 'Brand',
    '@id': `${origin}${brand.href}#brand`,
    name: brand.name,
    description: brand.portfolioDescription ?? brand.description,
    url: `${origin}${brand.href}`,
    image: `${origin}${brand.image}`,
    ...(brand.logo && { logo: `${origin}${brand.logo}` }),
    ...(brand.websiteUrl && { sameAs: brand.websiteUrl }),
  }));
  const currentBrand = brandEntries.find(({ url }) => url === origin + path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        description: siteConfig.description,
        url: `${origin}/`,
        logo: `${origin}/kgt-wordmark.webp`,
        email: siteConfig.contact.email,
        brand: brandEntries.map((entry) => ({ '@id': entry['@id'] })),
      },
      ...brandEntries,
      ...(currentBrand ? [{
        '@type': 'WebPage',
        '@id': `${origin}${path}#webpage`,
        url: origin + path,
        mainEntity: { '@id': currentBrand['@id'] },
        publisher: { '@id': organizationId },
      }] : []),
    ],
  };
}
