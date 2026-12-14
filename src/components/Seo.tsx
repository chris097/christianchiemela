import Head from 'next/head';
import { site } from '@/config/site';

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown>;
  noindex?: boolean;
};

const Seo = ({
  title,
  description = site.description,
  path = '/',
  image = site.ogImage,
  type = 'website',
  jsonLd,
  noindex,
}: SeoProps) => {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
  const url = `${site.url}${path === '/' ? '' : path}`;
  const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@chris_chiemela" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </Head>
  );
};

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}${site.ogImage}`,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressCountry: 'NG' },
  sameAs: Object.values(site.socials),
  knowsAbout: ['React', 'Next.js', 'React Native', 'TypeScript', 'Frontend architecture', 'Mobile development'],
};

export default Seo;
