// Vercel serverless function: GET /robots.txt (rewritten from /api/robots)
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
  res.setHeader('Content-Type', 'text/plain');
  res.status(200).send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
}
