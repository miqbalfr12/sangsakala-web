import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/checkout',
          '/api/',
          '/_next/',
          '/static/',
        ],
      },
    ],
    sitemap: 'https://sangsakala.com/sitemap.xml',
    host: 'https://sangsakala.com',
  };
}
