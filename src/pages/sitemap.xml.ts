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
  '/velldot/erp/',
  '/velldot/erp/features/',
  '/velldot/erp/pricing/',
  '/velldot/erp/resources/',
  '/velldot/erp/support/',
  '/velldot/signatures/',
  '/velldot/signatures/features/',
  '/velldot/signatures/pricing/',
  '/velldot/signatures/trial/',
  '/velldot/signatures/resources/',
  '/velldot/signatures/support/',
  '/velldot/projects/', '/velldot/projects/features/', '/velldot/projects/pricing/', '/velldot/projects/trial/', '/velldot/projects/resources/', '/velldot/projects/support/',
  '/velldot/finance/', '/velldot/finance/features/', '/velldot/finance/pricing/', '/velldot/finance/trial/', '/velldot/finance/resources/', '/velldot/finance/support/',
  '/velldot/procurement/', '/velldot/procurement/features/', '/velldot/procurement/pricing/', '/velldot/procurement/trial/', '/velldot/procurement/resources/', '/velldot/procurement/support/',
  '/velldot/hr/', '/velldot/hr/features/', '/velldot/hr/pricing/', '/velldot/hr/trial/', '/velldot/hr/resources/', '/velldot/hr/support/',
  '/velldot/inventory/', '/velldot/inventory/features/', '/velldot/inventory/pricing/', '/velldot/inventory/trial/', '/velldot/inventory/resources/', '/velldot/inventory/support/',
  '/velldot/sales-crm/', '/velldot/sales-crm/features/', '/velldot/sales-crm/pricing/', '/velldot/sales-crm/trial/', '/velldot/sales-crm/resources/', '/velldot/sales-crm/support/',
  '/velldot/helpdesk/', '/velldot/helpdesk/features/', '/velldot/helpdesk/pricing/', '/velldot/helpdesk/trial/', '/velldot/helpdesk/resources/', '/velldot/helpdesk/support/',
  '/velldot/assets/', '/velldot/assets/features/', '/velldot/assets/pricing/', '/velldot/assets/trial/', '/velldot/assets/resources/', '/velldot/assets/support/',
  '/velldot/pos/', '/velldot/pos/features/', '/velldot/pos/pricing/', '/velldot/pos/trial/', '/velldot/pos/resources/', '/velldot/pos/support/',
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
