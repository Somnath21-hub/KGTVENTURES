import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router';
import { pageMetadata, siteOrigin } from '../data/pageMetadata';
import { siteConfig } from '../data/siteConfig';

export default function PageMeta() {
  const { pathname } = useLocation();
  const { path, title, description, image, type, noindex } = pageMetadata(pathname);
  const url = path && siteOrigin ? siteOrigin + path : null;
  const socialImage = image && siteOrigin ? siteOrigin + image : null;
  const organization = path === '/' ? {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    ...(url && { url, logo: siteOrigin + '/kgt-wordmark.webp' }),
  } : null;

  return (
    <Helmet defer={false}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      {url && <link rel="canonical" href={url} />}
      {type && <meta property="og:type" content={type} />}
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      {socialImage && <meta property="og:image" content={socialImage} />}
      <meta name="twitter:card" content={socialImage ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {socialImage && <meta name="twitter:image" content={socialImage} />}
      {organization && <script type="application/ld+json">{JSON.stringify(organization).replace(/</gu, '\\u003c')}</script>}
    </Helmet>
  );
}
