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
    title: 'About KGT Ventures | Indian Consumer Brand House',
    description: 'Learn about the origins, mission and values of KGT Ventures, an Indian consumer brand house based in Ranchi, Jharkhand.',
  },
  '/brands': {
    title: 'Our Ventures | KGT Ventures',
    description: 'Explore Kavvi Sarees, Nivala Food and upcoming venture Uphaarly, the consumer brands in the KGT Ventures portfolio.',
  },
  '/founder': {
    title: 'Kunal Gupta, Founder & CEO | KGT Ventures',
    description: 'Meet Kunal Gupta, founder of KGT Ventures, and learn about his approach to building Indian consumer brands.',
    image: siteConfig.founder.image,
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
    return { path, image, type: 'website', ...mainPages[path] };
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
      type: 'website',
    };
  }

  return {
    title: 'Page not found | KGT Ventures',
    description: 'Browse the KGT Ventures site and explore our consumer brands.',
    noindex: true,
  };
}
