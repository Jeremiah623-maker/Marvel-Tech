// Vercel serverless function: GET /sitemap.xml (rewritten from /api/sitemap)
// Mirrors the Express handler in server.ts.

function getBaseUrl(req) {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured) && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost';
  return `${proto}://${host}`;
}

export default function handler(req, res) {
  const baseUrl = getBaseUrl(req);
  const routes = [
    '/',
    '/services/website-design-development',
    '/services/shopify-store-development',
    '/services/seo-organic-growth',
    '/services/ai-video-ads-reels',
    '/services/website-speed-optimization',
    '/services/marvel-response-system',
    '/pricing',
    '/joseph-marvel',
    '/seo-for-construction-companies',
    '/seo-for-authors-and-coaches',
    '/ai-video-ads-for-shopify-stores',
    '/insights',
    '/insights/why-builders-dont-show-up-on-google',
    '/insights/google-business-profile-for-builders-checklist',
    '/insights/how-much-does-seo-cost-small-construction-business',
    '/insights/why-authors-books-dont-show-up-on-google',
    '/insights/seo-for-life-coaches-get-found-in-your-city',
    '/insights/ai-video-ads-for-shopify-stores-product-videos-that-sell',
    '/privacy-policy',
    '/terms-of-service',
  ];
  const lastMod = new Date().toISOString().split('T')[0];
  const urlsXml = routes
    .map(
      (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : (route.startsWith('/services/') || route.startsWith('/seo-for-') || route.startsWith('/ai-video-ads-')) ? '0.9' : route === '/joseph-marvel' ? '0.8' : route.startsWith('/insights') ? '0.7' : '0.4'}</priority>
  </url>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'application/xml');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`);
}
