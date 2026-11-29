import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { services, servicePillars } from '../data/services';
import { siteUrl } from '../config';

const staticPaths = [
  '/',
  '/services/',
  '/about/',
  '/solutions/',
  '/products/',
  '/velldot/',
  '/insights/',
  '/contact/',
  '/privacy/',
];

export const GET: APIRoute = async () => {
  const [articles, useCases] = await Promise.all([
    getCollection('articles'),
    getCollection('useCases'),
  ]);
  const primaryServicePaths = new Set(servicePillars.map((pillar) => pillar.href));
  const origin = siteUrl.replace(/\/$/, '');
  const paths = Array.from(new Set([
    ...staticPaths,
    ...servicePillars.map((pillar) => pillar.href),
    ...services
      .filter((service) => !primaryServicePaths.has(`/services/${service.slug}/`))
      .map((service) => `/services/${service.slug}/`),
    ...useCases.map((useCase) => `/solutions/${useCase.id}/`),
    ...articles.map((article) => `/insights/${article.id}/`),
  ]));
  const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
