import { NextSeo } from 'next-seo';
import { SITE_URL } from '../lib/site';

export default function Seo({ title, description, path = '/' }) {
  const url = `${SITE_URL}${path}`;
  return (
    <NextSeo
      title={title}
      description={description}
      canonical={url}
      openGraph={{
        url,
        title,
        description,
        type: 'website',
        siteName: 'AgeFlow',
        images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'AgeFlow age calculator' }],
      }}
      twitter={{ cardType: 'summary_large_image' }}
    />
  );
}
